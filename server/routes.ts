import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { fileService } from "./services/fileService";
import multer from "multer";
import path from "path";
import fs from "fs";
import { insertFileSchema, insertFolderSchema } from "@shared/schema";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Health check route (public, for Railway health probes)
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // File upload route
  app.post('/api/files/upload', isAuthenticated, upload.single('file'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const userId = req.user.claims.sub;
      const { originalname, mimetype, buffer, size } = req.file;
      const { folderId } = req.body;

      // Save file to disk
      const filePath = await fileService.saveFile(buffer, originalname, mimetype);
      
      // Generate thumbnail if applicable
      const thumbnailPath = await fileService.generateThumbnail(filePath, mimetype);

      // Save file metadata to database
      const fileData = {
        name: originalname,
        originalName: originalname,
        mimeType: mimetype,
        size,
        path: filePath,
        thumbnailPath,
        userId,
        folderId: folderId || null,
      };

      const validatedData = insertFileSchema.parse(fileData);
      const savedFile = await storage.createFile(validatedData);

      res.json({
        ...savedFile,
        url: fileService.getFileUrl(savedFile.path),
        thumbnailUrl: savedFile.thumbnailPath ? fileService.getThumbnailUrl(savedFile.thumbnailPath) : null,
      });
    } catch (error) {
      console.error("Error uploading file:", error);
      res.status(500).json({ message: "Failed to upload file" });
    }
  });

  // Get user files
  app.get('/api/files', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { folderId, type } = req.query;

      let files;
      if (type) {
        files = await storage.getFilesByType(userId, type);
      } else {
        files = await storage.getFilesByUserId(userId, folderId);
      }

      const filesWithUrls = files.map(file => ({
        ...file,
        url: fileService.getFileUrl(file.path),
        thumbnailUrl: file.thumbnailPath ? fileService.getThumbnailUrl(file.thumbnailPath) : null,
      }));

      res.json(filesWithUrls);
    } catch (error) {
      console.error("Error fetching files:", error);
      res.status(500).json({ message: "Failed to fetch files" });
    }
  });

  // Get single file
  app.get('/api/files/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;

      const file = await storage.getFileById(id, userId);
      if (!file) {
        return res.status(404).json({ message: "File not found" });
      }

      res.json({
        ...file,
        url: fileService.getFileUrl(file.path),
        thumbnailUrl: file.thumbnailPath ? fileService.getThumbnailUrl(file.thumbnailPath) : null,
      });
    } catch (error) {
      console.error("Error fetching file:", error);
      res.status(500).json({ message: "Failed to fetch file" });
    }
  });

  // Serve files (with authentication and authorization)
  app.get('/api/files/serve/:filename', isAuthenticated, async (req: any, res) => {
    try {
      const { filename } = req.params;
      const userId = req.user.claims.sub;
      
      // Find the file in database to ensure user owns it
      const files = await storage.getFilesByUserId(userId);
      const file = files.find(f => path.basename(f.path) === filename);
      
      if (!file) {
        return res.status(404).json({ message: "File not found" });
      }
      
      const filePath = path.join(process.env.UPLOADS_DIR || 'uploads', filename);
      
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "File not found" });
      }

      res.sendFile(path.resolve(filePath));
    } catch (error) {
      console.error("Error serving file:", error);
      res.status(500).json({ message: "Failed to serve file" });
    }
  });

  // Serve thumbnails (with authentication and authorization)
  app.get('/api/files/thumbnail/:filename', isAuthenticated, async (req: any, res) => {
    try {
      const { filename } = req.params;
      const userId = req.user.claims.sub;
      
      // Find the file in database to ensure user owns it
      const files = await storage.getFilesByUserId(userId);
      const file = files.find(f => f.thumbnailPath && path.basename(f.thumbnailPath) === filename);
      
      if (!file) {
        return res.status(404).json({ message: "Thumbnail not found" });
      }
      
      const filePath = path.join(process.env.THUMBNAILS_DIR || 'thumbnails', filename);
      
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ message: "Thumbnail not found" });
      }

      res.sendFile(path.resolve(filePath));
    } catch (error) {
      console.error("Error serving thumbnail:", error);
      res.status(500).json({ message: "Failed to serve thumbnail" });
    }
  });

  // Delete file
  app.delete('/api/files/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;

      const file = await storage.getFileById(id, userId);
      if (!file) {
        return res.status(404).json({ message: "File not found" });
      }

      // Delete from database
      await storage.deleteFile(id, userId);

      // Delete physical files
      await fileService.deleteFile(file.path);
      if (file.thumbnailPath) {
        await fileService.deleteFile(file.thumbnailPath);
      }

      res.json({ message: "File deleted successfully" });
    } catch (error) {
      console.error("Error deleting file:", error);
      res.status(500).json({ message: "Failed to delete file" });
    }
  });

  // Update file
  app.patch('/api/files/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const { name, folderId } = req.body;

      const updatedFile = await storage.updateFile(id, userId, { name, folderId });
      if (!updatedFile) {
        return res.status(404).json({ message: "File not found" });
      }

      res.json({
        ...updatedFile,
        url: fileService.getFileUrl(updatedFile.path),
        thumbnailUrl: updatedFile.thumbnailPath ? fileService.getThumbnailUrl(updatedFile.thumbnailPath) : null,
      });
    } catch (error) {
      console.error("Error updating file:", error);
      res.status(500).json({ message: "Failed to update file" });
    }
  });

  // Folder routes
  app.post('/api/folders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { name, parentId } = req.body;

      const folderData = insertFolderSchema.parse({
        name,
        userId,
        parentId: parentId || null,
      });

      const folder = await storage.createFolder(folderData);
      res.json(folder);
    } catch (error) {
      console.error("Error creating folder:", error);
      res.status(500).json({ message: "Failed to create folder" });
    }
  });

  app.get('/api/folders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { parentId } = req.query;

      const folders = await storage.getFoldersByUserId(userId, parentId);
      res.json(folders);
    } catch (error) {
      console.error("Error fetching folders:", error);
      res.status(500).json({ message: "Failed to fetch folders" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

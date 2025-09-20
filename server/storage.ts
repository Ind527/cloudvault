import {
  users,
  files,
  folders,
  type User,
  type UpsertUser,
  type File,
  type InsertFile,
  type Folder,
  type InsertFolder,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser & { id: string }): Promise<User>;
  
  // File operations
  createFile(file: InsertFile): Promise<File>;
  getFilesByUserId(userId: string, folderId?: string | null): Promise<File[]>;
  getFileById(id: string, userId: string): Promise<File | undefined>;
  updateFile(id: string, userId: string, updates: Partial<InsertFile>): Promise<File | undefined>;
  deleteFile(id: string, userId: string): Promise<boolean>;
  getFilesByType(userId: string, mimeType: string): Promise<File[]>;
  
  // Folder operations
  createFolder(folder: InsertFolder): Promise<Folder>;
  getFoldersByUserId(userId: string, parentId?: string | null): Promise<Folder[]>;
  getFolderById(id: string, userId: string): Promise<Folder | undefined>;
  updateFolder(id: string, userId: string, updates: Partial<InsertFolder>): Promise<Folder | undefined>;
  deleteFolder(id: string, userId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser & { id: string }): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // File operations
  async createFile(file: InsertFile): Promise<File> {
    const [newFile] = await db.insert(files).values(file).returning();
    return newFile;
  }

  async getFilesByUserId(userId: string, folderId?: string | null): Promise<File[]> {
    const conditions = [
      eq(files.userId, userId),
      eq(files.isDeleted, false)
    ];
    
    if (folderId !== undefined) {
      conditions.push(eq(files.folderId, folderId));
    }
    
    return await db
      .select()
      .from(files)
      .where(and(...conditions))
      .orderBy(desc(files.createdAt));
  }

  async getFileById(id: string, userId: string): Promise<File | undefined> {
    const [file] = await db
      .select()
      .from(files)
      .where(
        and(
          eq(files.id, id),
          eq(files.userId, userId),
          eq(files.isDeleted, false)
        )
      );
    return file;
  }

  async updateFile(id: string, userId: string, updates: Partial<InsertFile>): Promise<File | undefined> {
    const [file] = await db
      .update(files)
      .set({ ...updates, updatedAt: new Date() })
      .where(
        and(
          eq(files.id, id),
          eq(files.userId, userId),
          eq(files.isDeleted, false)
        )
      )
      .returning();
    return file;
  }

  async deleteFile(id: string, userId: string): Promise<boolean> {
    const [file] = await db
      .update(files)
      .set({ isDeleted: true, updatedAt: new Date() })
      .where(
        and(
          eq(files.id, id),
          eq(files.userId, userId),
          eq(files.isDeleted, false)
        )
      )
      .returning();
    return !!file;
  }

  async getFilesByType(userId: string, mimeType: string): Promise<File[]> {
    return await db
      .select()
      .from(files)
      .where(
        and(
          eq(files.userId, userId),
          eq(files.isDeleted, false),
          eq(files.mimeType, mimeType)
        )
      )
      .orderBy(desc(files.createdAt));
  }

  // Folder operations
  async createFolder(folder: InsertFolder): Promise<Folder> {
    const result = await db.insert(folders).values(folder).returning();
    return result[0] as Folder;
  }

  async getFoldersByUserId(userId: string, parentId?: string | null): Promise<Folder[]> {
    const conditions = [eq(folders.userId, userId)];
    
    if (parentId !== undefined) {
      conditions.push(eq(folders.parentId, parentId));
    }
    
    return await db
      .select()
      .from(folders)
      .where(and(...conditions))
      .orderBy(asc(folders.name));
  }

  async getFolderById(id: string, userId: string): Promise<Folder | undefined> {
    const [folder] = await db
      .select()
      .from(folders)
      .where(
        and(
          eq(folders.id, id),
          eq(folders.userId, userId)
        )
      );
    return folder;
  }

  async updateFolder(id: string, userId: string, updates: Partial<InsertFolder>): Promise<Folder | undefined> {
    const [folder] = await db
      .update(folders)
      .set({ ...updates, updatedAt: new Date() })
      .where(
        and(
          eq(folders.id, id),
          eq(folders.userId, userId)
        )
      )
      .returning();
    return folder;
  }

  async deleteFolder(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(folders)
      .where(
        and(
          eq(folders.id, id),
          eq(folders.userId, userId)
        )
      )
      .returning();
    return (result as any[]).length > 0;
  }
}

export const storage = new DatabaseStorage();

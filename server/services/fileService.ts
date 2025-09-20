import sharp from 'sharp';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import { randomUUID } from 'crypto';
import ffmpegPath from 'ffmpeg-static';

export class FileService {
  private uploadDir = process.env.UPLOADS_DIR || 'uploads';
  private thumbnailDir = process.env.THUMBNAILS_DIR || 'thumbnails';

  constructor() {
    this.ensureDirectories();
  }

  private async ensureDirectories() {
    try {
      await fs.mkdir(this.uploadDir, { recursive: true });
      await fs.mkdir(this.thumbnailDir, { recursive: true });
    } catch (error) {
      console.error('Failed to create directories:', error);
    }
  }

  async saveFile(buffer: Buffer, originalName: string, mimeType: string): Promise<string> {
    const fileId = randomUUID();
    // Sanitize file extension and prevent path traversal
    const extension = this.sanitizeExtension(path.extname(originalName));
    const filename = `${fileId}${extension}`;
    const filepath = path.join(this.uploadDir, filename);

    await fs.writeFile(filepath, buffer);
    return filepath;
  }

  private sanitizeExtension(ext: string): string {
    // Remove any path separators and ensure single extension
    const cleaned = ext.replace(/[/\\]/g, '').toLowerCase();
    // Only allow alphanumeric and common file extensions
    if (!/^\.[a-z0-9]{1,5}$/.test(cleaned)) {
      return '.bin'; // Default for unknown extensions
    }
    return cleaned;
  }

  async generateImageThumbnail(filePath: string): Promise<string> {
    const fileId = randomUUID();
    const thumbnailPath = path.join(this.thumbnailDir, `${fileId}.jpg`);

    await sharp(filePath)
      .resize(400, 400, {
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality: 80 })
      .toFile(thumbnailPath);

    return thumbnailPath;
  }

  async generateVideoThumbnail(filePath: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const fileId = randomUUID();
      const thumbnailPath = path.join(this.thumbnailDir, `${fileId}.jpg`);

      const ffmpeg = spawn(ffmpegPath!, [
        '-i', filePath,
        '-ss', '00:00:01',
        '-vframes', '1',
        '-vf', 'scale=400:400:force_original_aspect_ratio=increase,crop=400:400',
        '-y',
        thumbnailPath
      ]);

      ffmpeg.on('close', (code) => {
        if (code === 0) {
          resolve(thumbnailPath);
        } else {
          reject(new Error(`FFmpeg process exited with code ${code}`));
        }
      });

      ffmpeg.on('error', (error) => {
        reject(error);
      });
    });
  }

  async generateThumbnail(filePath: string, mimeType: string): Promise<string | null> {
    try {
      if (mimeType.startsWith('image/')) {
        return await this.generateImageThumbnail(filePath);
      } else if (mimeType.startsWith('video/')) {
        return await this.generateVideoThumbnail(filePath);
      }
      return null;
    } catch (error) {
      console.error('Failed to generate thumbnail:', error);
      return null;
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  }

  async getFileStats(filePath: string) {
    try {
      const stats = await fs.stat(filePath);
      return stats;
    } catch (error) {
      return null;
    }
  }

  getFileUrl(filePath: string): string {
    return `/api/files/serve/${path.basename(filePath)}`;
  }

  getThumbnailUrl(thumbnailPath: string): string {
    return `/api/files/thumbnail/${path.basename(thumbnailPath)}`;
  }
}

export const fileService = new FileService();

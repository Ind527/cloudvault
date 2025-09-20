# CloudStore - File Storage Website

## Project Overview
CloudStore is a complete file storage website with authentication, supporting video, photo, and document uploads. The website features automatic square thumbnail generation, full-screen viewer with playback controls, and responsive design. The application is developed in Indonesian language (Bahasa Indonesia) and is ready for deployment on Railway.

## Current Status: ✅ DEPLOYMENT READY

### Completed Features
- ✅ Complete authentication system using Replit Auth (Google, GitHub, email/password)
- ✅ File upload system with drag-and-drop interface
- ✅ Automatic thumbnail generation (400x400 square) for images and videos
- ✅ Multi-format support: Images (JPG, PNG, GIF, WebP), Videos (MP4, MOV, AVI, MKV), Documents (PDF, DOC, DOCX)
- ✅ Responsive UI with sidebar navigation and file grid display
- ✅ Full-screen viewer for images and videos with playback controls
- ✅ PostgreSQL database with proper schema for users, files, and folders
- ✅ Security improvements: authenticated file serving, CSRF protection, filename sanitization
- ✅ FFmpeg integration using ffmpeg-static for video thumbnails
- ✅ Railway deployment configuration and documentation

### Recent Bug Fixes
1. **Authentication Flow**: Fixed unique constraint violation in user upsert logic
2. **File Upload**: Fixed FormData handling in apiRequest function to properly support multipart uploads
3. **Security**: Added authentication to file serving routes to prevent unauthorized access
4. **CSRF Protection**: Added sameSite cookie configuration for session security

## Technical Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn/ui components
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Replit Auth integration with OAuth support
- **File Processing**: Sharp (images), FFmpeg (videos)
- **Deployment**: Railway-ready with proper configuration

## Architecture

### Frontend Components
- `upload-zone.tsx`: Drag-and-drop file upload interface
- `file-grid.tsx`: Responsive grid display for files with thumbnails
- `file-viewer.tsx`: Full-screen modal viewer for images and videos
- `sidebar.tsx`: Navigation sidebar with user info
- `header.tsx`: Top navigation with search and upload controls

### Backend Services
- `fileService.ts`: File handling, thumbnail generation, secure storage
- `storage.ts`: Database operations with user scoping and soft deletes
- `replitAuth.ts`: Authentication middleware and session management
- `routes.ts`: API endpoints with proper authentication and validation

### Database Schema
```sql
-- Users table
users (id, email, firstName, lastName, profileImageUrl, createdAt, updatedAt)

-- Files table  
files (id, name, originalName, mimeType, size, path, thumbnailPath, userId, folderId, isDeleted, createdAt, updatedAt)

-- Folders table
folders (id, name, userId, parentId, createdAt, updatedAt)

-- Sessions table (managed by connect-pg-simple)
sessions (sid, sess, expire)
```

## Security Features
- **File Access Control**: Users can only access their own files
- **Authenticated Routes**: All file operations require authentication
- **CSRF Protection**: Session cookies with sameSite configuration
- **Filename Sanitization**: Prevents path traversal attacks
- **Randomized Storage**: Files stored with UUID filenames
- **Secure Sessions**: PostgreSQL-backed sessions with proper expiration

## User Interface (Indonesian Language)
- Landing page with "Masuk" (Login) button and feature descriptions
- Home page with "File Saya" (My Files) header
- Upload zone with "Seret dan lepas file di sini" (Drag and drop files here)
- Navigation items: Beranda, Foto, Video, Dokumen, Folder, Sampah
- File actions: Unduh (Download), Bagikan (Share), Hapus (Delete)
- Empty state: "Belum ada file" (No files yet)

## Responsive Design
- **Desktop (≥1024px)**: Full sidebar + multi-column file grid (3-4 columns)
- **Tablet (≥768px)**: Adjusted sidebar + medium file grid (2-3 columns)
- **Mobile (≥375px)**: Collapsed sidebar + single/double column file grid
- Touch-friendly controls and proper mobile optimization

## Deployment Configuration

### Railway Setup
The application is configured for Railway deployment with:
- `railway.json`: Optimized build and deployment settings
- `DEPLOYMENT.md`: Comprehensive deployment guide
- Production build scripts in `package.json`
- Environment variable documentation

### Required Environment Variables
```bash
# Database (Railway PostgreSQL)
DATABASE_URL=postgresql://...
PGDATABASE, PGHOST, PGPASSWORD, PGPORT, PGUSER

# Authentication
SESSION_SECRET=your-secret-key
REPL_ID=your-replit-app-id
ISSUER_URL=https://replit.com/oidc
RAILWAY_STATIC_URL=your-app.railway.app
REPLIT_DOMAINS=your-app.railway.app

# File Storage (optional, for persistent storage)
UPLOADS_DIR=/app/storage/uploads
THUMBNAILS_DIR=/app/storage/thumbnails
```

### File Storage Strategy
For production deployment:
1. **Railway Volumes**: Recommended for file persistence across deployments
2. **Object Storage**: For high-scale applications (S3, Google Cloud Storage)
3. **Environment Configuration**: Proper paths for uploads and thumbnails

## Testing Status
- ✅ Authentication flow: Landing page → Login → Authenticated home
- ✅ File upload: Drag-and-drop with FormData support
- ✅ Thumbnail generation: Square 400x400 images and video frames
- ✅ File management: Grid display, full-screen viewer, download/share/delete
- ✅ Responsive design: Desktop, tablet, and mobile layouts
- ✅ Security: Authenticated file access and proper authorization

## Development Commands
```bash
# Development
npm run dev              # Start development server

# Production Build
npm run build           # Build for production
npm run start          # Start production server

# Database
npm run db:push        # Sync database schema
```

## File Upload Specifications
- **Maximum file size**: 100MB per file
- **Supported formats**: 
  - Images: JPG, JPEG, PNG, GIF, WebP
  - Videos: MP4, MOV, AVI, MKV
  - Documents: PDF, DOC, DOCX
- **Thumbnail generation**: 400x400 pixels, center-cropped, JPEG format
- **Storage**: Randomized UUID filenames for security

## Performance Optimizations
- Efficient database queries with user scoping
- Thumbnail caching and optimized serving
- Responsive image loading
- Lazy loading for file grids
- Proper error handling and loading states

## Monitoring and Maintenance
- Railway provides built-in monitoring and logging
- Database backup strategy with PostgreSQL
- Error tracking through application logs
- Performance monitoring through Railway dashboard

## Known Limitations
1. **File Storage**: Currently using local filesystem (ephemeral on Railway)
   - Solution: Configure Railway volumes or object storage
2. **Video Processing**: Depends on FFmpeg availability
   - Solution: Using ffmpeg-static package for reliability
3. **Scalability**: Single-server deployment
   - Solution: Railway autoscaling and CDN integration

## Future Enhancements
- Object storage integration (S3-compatible)
- Advanced file sharing with expiring links
- Folder organization and nested structure
- File versioning and history
- Advanced search and filtering
- Bulk operations (upload, download, delete)
- User storage quotas and analytics
- Admin panel for system management

## Support and Documentation
- `DEPLOYMENT.md`: Complete Railway deployment guide
- Inline code documentation
- Error handling with descriptive messages
- Development setup instructions in README.md

---

**Status**: Ready for production deployment on Railway with comprehensive security, performance, and reliability features.
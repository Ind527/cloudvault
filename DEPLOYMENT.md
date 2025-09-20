# Railway Deployment Guide for CloudStore

## Overview
CloudStore is a complete file storage website with authentication, supporting video, photo, and document uploads with automatic thumbnail generation. This guide will help you deploy the application to Railway.

## Prerequisites
- Railway account
- PostgreSQL database (Railway provides this)
- Required environment variables

## Deployment Steps

### 1. Environment Variables
Set the following environment variables in your Railway project:

#### Required
```bash
# Database (Railway PostgreSQL)
DATABASE_URL=postgresql://user:password@hostname:port/database
PGDATABASE=your_database_name
PGHOST=hostname
PGPASSWORD=password  
PGPORT=5432
PGUSER=username

# Authentication
SESSION_SECRET=your-secret-session-key-here
REPL_ID=your-replit-app-id
ISSUER_URL=https://replit.com/oidc

# Railway Domains (comma-separated)
RAILWAY_STATIC_URL=your-app.railway.app
REPLIT_DOMAINS=your-app.railway.app
```

#### Optional (for persistent storage)
```bash
# File Storage Paths (use Railway volumes)
UPLOADS_DIR=/app/uploads
THUMBNAILS_DIR=/app/thumbnails
```

### 2. Railway Configuration
The project includes `railway.json` with optimized settings:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run start",
    "healthcheckPath": "/api/auth/user"
  }
}
```

### 3. Database Setup
1. Add PostgreSQL service to your Railway project
2. Railway automatically provides DATABASE_URL
3. The application will automatically create required tables on first run

### 4. File Storage (Critical for Production)

#### Option A: Railway Volumes (Recommended)
1. Add a Railway volume to your service
2. Mount it to `/app/storage`
3. Set environment variables:
   ```bash
   UPLOADS_DIR=/app/storage/uploads
   THUMBNAILS_DIR=/app/storage/thumbnails
   ```

#### Option B: External Object Storage
For high-scale production, consider integrating with:
- AWS S3
- Google Cloud Storage
- Railway's upcoming object storage

### 5. Deploy to Railway

#### Via Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway link [your-project-id]
railway up
```

#### Via GitHub Integration
1. Connect your Repository to Railway
2. Railway will automatically detect and deploy
3. Configure environment variables in Railway dashboard

### 6. Post-Deployment Setup

#### Domain Configuration
1. Set up custom domain in Railway (optional)
2. Update RAILWAY_STATIC_URL and REPLIT_DOMAINS
3. Configure OAuth callback URLs if using external auth

#### SSL/TLS
Railway automatically provides SSL certificates for .railway.app domains and custom domains.

## Security Considerations

### File Access Control
- Files are served through authenticated endpoints
- Users can only access their own files
- Thumbnails are also access-controlled

### Session Security
- Secure cookies with sameSite protection
- CSRF protection enabled
- Sessions stored in PostgreSQL

### File Upload Security
- File extensions sanitized to prevent path traversal
- Filenames are randomized UUIDs
- Maximum file size: 100MB per file

## Monitoring and Logging

Railway provides built-in monitoring for:
- Application logs
- Performance metrics
- Error tracking
- Database monitoring

## Troubleshooting

### Common Issues

#### FFmpeg Not Found
- The application uses `ffmpeg-static` package
- Video thumbnails may fail if FFmpeg isn't available
- Check logs for FFmpeg-related errors

#### File Storage Issues
- Ensure UPLOADS_DIR and THUMBNAILS_DIR are writable
- Consider using Railway volumes for persistence
- Files uploaded to ephemeral filesystem will be lost on restart

#### Authentication Problems
- Verify all auth environment variables are set
- Check REPLIT_DOMAINS matches your Railway domain
- Ensure SESSION_SECRET is properly configured

#### Database Connection
- Verify DATABASE_URL is correct
- Check PostgreSQL service is running
- Ensure database user has proper permissions

### Support
For deployment issues:
1. Check Railway logs in the dashboard
2. Verify all environment variables are set
3. Check database connectivity
4. Review file storage configuration

## Environment Variable Checklist

Before deploying, ensure you have configured:

- [ ] DATABASE_URL (from Railway PostgreSQL)
- [ ] SESSION_SECRET (random secure string)
- [ ] REPL_ID (for authentication)
- [ ] RAILWAY_STATIC_URL (your Railway domain)
- [ ] REPLIT_DOMAINS (your Railway domain)
- [ ] UPLOADS_DIR (if using volumes)
- [ ] THUMBNAILS_DIR (if using volumes)

## Performance Optimization

For production workloads:
1. Enable Railway autoscaling
2. Use Railway volumes for file storage
3. Consider CDN for file serving
4. Monitor database performance
5. Set up proper error logging

## Backup Strategy

### Database Backups
Railway provides automatic PostgreSQL backups. Configure:
- Daily automated backups
- Point-in-time recovery
- Export capabilities

### File Backups
If using Railway volumes:
- Regular volume snapshots
- External backup to cloud storage
- Disaster recovery plan

## Updates and Maintenance

### Rolling Updates
Railway supports zero-downtime deployments:
1. Push changes to connected repository
2. Railway automatically builds and deploys
3. Health checks ensure smooth transition

### Database Migrations
The application uses Drizzle ORM:
```bash
# Run migrations (if needed)
npm run db:push
```

This guide ensures a successful CloudStore deployment on Railway with proper security, performance, and reliability considerations.
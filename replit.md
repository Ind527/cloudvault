# Cloud File Storage Application

## Overview

This is a modern cloud file storage application built with React and Express. The app provides secure file upload, management, and viewing capabilities with automatic thumbnail generation. Users can upload various file types (images, videos, documents), organize them in folders, and view them through an integrated file viewer. The application features a responsive design optimized for both desktop and mobile devices, with a clean and intuitive user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Router**: Lightweight client-side routing for navigation
- **TanStack Query**: Powerful data fetching, caching, and synchronization
- **Shadcn/ui Components**: Consistent, accessible UI components built on Radix UI primitives
- **Tailwind CSS**: Utility-first styling with custom design system variables
- **Mobile-First Design**: Responsive layout with dedicated mobile navigation

### Backend Architecture
- **Express.js Server**: RESTful API with middleware for logging and error handling
- **TypeScript**: Type-safe server-side development
- **File Upload Handling**: Multer for multipart form data processing with memory storage
- **Image Processing**: Sharp library for thumbnail generation and image optimization
- **Video Processing**: FFmpeg integration for video thumbnail extraction
- **Session Management**: Express sessions with PostgreSQL storage

### Database Design
- **PostgreSQL with Drizzle ORM**: Type-safe database operations with schema validation
- **User Management**: User profiles with authentication metadata
- **File Storage**: File metadata including path, size, MIME type, and thumbnail references
- **Folder Hierarchy**: Nested folder structure with parent-child relationships
- **Session Storage**: Secure session persistence in database

### Authentication System
- **Replit OpenID Connect**: OAuth 2.0 authentication flow using Replit's identity provider
- **Passport.js Integration**: Standardized authentication middleware
- **Session-Based Auth**: Secure cookie-based session management
- **User Profile Sync**: Automatic user creation and profile updates from OAuth claims

### File Management System
- **Multi-Format Support**: Images, videos, documents, and general file types
- **Automatic Thumbnails**: Smart thumbnail generation based on file type
- **Folder Organization**: Hierarchical folder structure for file organization
- **File Operations**: Upload, download, delete, and metadata management
- **Storage Optimization**: Efficient file storage with configurable size limits

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL database for production deployment
- **Replit Authentication**: OAuth 2.0 identity provider for user authentication
- **Node.js Runtime**: Server-side JavaScript execution environment

### File Processing
- **Sharp**: High-performance image processing for thumbnails and optimization
- **FFmpeg**: Video processing for thumbnail extraction and metadata
- **Multer**: Multipart form data handling for file uploads

### UI and Styling
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide Icons**: Consistent icon library for UI elements
- **Google Fonts**: Typography with Space Grotesk and Geist font families

### Development Tools
- **TypeScript**: Static type checking for both frontend and backend
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for API requests and responses
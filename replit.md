# Overview

LicenseHub is a comprehensive enterprise software license management system designed to help organizations track, monitor, and manage their software licenses efficiently. The application provides automated license expiry notifications, cost tracking in multiple currencies, client management, and detailed reporting capabilities. It serves as a centralized platform for managing software procurement, renewal cycles, and compliance tracking.

# Recent Changes

**October 7, 2025 - Fixed Login API Connection Issue ✅**
- Resolved CORS error where frontend was trying to access old PHP backend at `/api_php_backup/login.php`
- Updated Login page (`src/pages/Login.tsx`) to use Express.js backend API at `/api/auth/login`
- Fixed PostgreSQL database connection and verified all API endpoints working correctly
- Updated user password hashes in database for proper authentication
- Login now working properly with credentials:
  - Admin: rohan.bhosale@cybaemtech.com / password
  - Accounts: accounts@cybaemtech.com / password

**October 7, 2025 - Migration to Replit Environment Complete ✅**
- Successfully migrated LicenseHub from Replit Agent to standard Replit environment
- Fixed port configuration (changed from 5013 to 5000 for Replit compatibility)
- Migrated database from MySQL to PostgreSQL (Replit's supported database)
- Created complete PostgreSQL schema with all tables (users, licenses, clients, currencies, etc.)
- Updated all database queries from MySQL syntax to PostgreSQL syntax
- Changed database driver from mysql2 to pg (PostgreSQL)
- All API endpoints now working with PostgreSQL backend
- Server successfully connected to PostgreSQL database
- Application fully functional and accessible via Replit webview
- Default login credentials:
  - Admin: rohan.bhosale@cybaemtech.com / password
  - Accounts: accounts@cybaemtech.com / password
- Migration verified and completed successfully

**September 16, 2025 - GitHub Import Replit Environment Setup Complete**
- Fresh GitHub import successfully configured for Replit environment
- Installed all Node.js dependencies (478 packages) and resolved all LSP diagnostics
- Fixed port configuration and resolved "app unreachable" issues  
- Fixed API routing issues - endpoints now return proper JSON instead of HTML responses
- Deployment configured for autoscale target with proper build commands

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Styling**: Tailwind CSS with custom dark mode support and responsive design
- **State Management**: React Hooks (useState, useEffect) with local component state
- **Routing**: React Router DOM for single-page application navigation
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular architecture with reusable components in `/components` and page-specific components in `/pages`

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Supabase Auth with session management and JWT tokens
- **API Design**: RESTful endpoints with CORS support for cross-origin requests
- **Database Connection**: Connection pooling using Neon serverless PostgreSQL
- **Email Notifications**: Supabase Edge Functions for automated license expiry notifications

## Data Storage Solutions
- **Primary Database**: PostgreSQL (Replit's native database service)
- **Database Driver**: pg (node-postgres) for PostgreSQL connections
- **Connection**: Using DATABASE_URL environment variable from Replit
- **Key Tables**:
  - `users`: User authentication and profile data (UUID primary keys)
  - `licenses`: Core license tracking with expiry dates and status
  - `clients`: Customer/client management linked to users
  - `currencies`: Multi-currency support with exchange rates
  - `tools`: Software tools catalog with cost information
  - `license_allocations`: License assignment and allocation tracking
  - `email_notifications`: Notification tracking and history
  - `notification_settings`: User-specific notification preferences
  - `license_usage_logs`: License access and usage audit trail

## Authentication & Authorization
- **Provider**: Supabase Auth with email/password authentication
- **Session Management**: JWT-based sessions with automatic refresh
- **Route Protection**: AuthWrapper component for protected routes
- **User Context**: Session state management across the application

## Notification System Architecture
- **Trigger Points**: 30, 15, 5, 1, and 0 days before license expiry, plus post-expiry
- **Delivery Method**: HTML email notifications via Supabase Edge Functions
- **Scheduling**: Automated daily checks using cron-style scheduling
- **Customization**: User-configurable notification preferences and timing
- **Tracking**: Complete email delivery status and history logging

# External Dependencies

## Core Services
- **Supabase**: Backend-as-a-Service providing authentication, database, and edge functions
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries

## Development & Build Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking for both frontend and backend
- **ESLint**: Code linting with React and TypeScript configurations
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing

## Frontend Libraries
- **React Router DOM**: Client-side routing and navigation
- **Recharts**: Data visualization library for charts and graphs
- **Lucide React**: Icon library for consistent UI iconography
- **date-fns**: Date manipulation and formatting utilities

## Backend Dependencies
- **Express.js**: Web application framework for Node.js
- **CORS**: Cross-origin resource sharing middleware
- **WebSocket (ws)**: Real-time communication support for Neon database

## Email & Notification Infrastructure
- **Supabase Edge Functions**: Serverless functions for email processing
- **HTML Email Templates**: Custom-designed responsive email layouts
- **Timezone Support**: Multi-timezone notification scheduling capabilities

## Development Utilities
- **Concurrently**: Running multiple development processes simultaneously
- **tsx**: TypeScript execution for development workflow
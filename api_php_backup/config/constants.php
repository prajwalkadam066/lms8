<?php
/**
 * Application Constants
 */

// Environment Configuration - defaults to production for safety
define('APP_ENV', getenv('APP_ENV') ?: 'production');

// API Configuration
define('API_VERSION', 'v1');
define('BASE_URL', '/api/' . API_VERSION);

// Authentication - use environment variable, fail fast in production if not set
$jwtSecret = getenv('JWT_SECRET');
if (APP_ENV === 'production' && empty($jwtSecret)) {
    error_log('CRITICAL: JWT_SECRET environment variable not set in production');
    header('Content-Type: application/json; charset=UTF-8');
    http_response_code(500);
    echo json_encode(['message' => 'Internal server error']);
    exit;
}
define('JWT_SECRET', $jwtSecret ?: 'dev-jwt-secret-for-development-only');
define('JWT_ALGORITHM', 'HS256');
define('JWT_EXPIRY', 3600 * 24); // 24 hours

// Response Status Codes
define('HTTP_OK', 200);
define('HTTP_CREATED', 201);
define('HTTP_BAD_REQUEST', 400);
define('HTTP_UNAUTHORIZED', 401);
define('HTTP_FORBIDDEN', 403);
define('HTTP_NOT_FOUND', 404);
define('HTTP_METHOD_NOT_ALLOWED', 405);
define('HTTP_INTERNAL_ERROR', 500);

// User Roles
define('ROLE_ADMIN', 'admin');
define('ROLE_ACCOUNTS', 'accounts');
define('ROLE_USER', 'user');

// Notification Types
define('NOTIFICATION_30_DAYS', '30_days');
define('NOTIFICATION_15_DAYS', '15_days');
define('NOTIFICATION_5_DAYS', '5_days');
define('NOTIFICATION_1_DAY', '1_day');
define('NOTIFICATION_EXPIRED', 'expired');

// License Status
define('LICENSE_ACTIVE', 'active');
define('LICENSE_EXPIRED', 'expired');
define('LICENSE_REVOKED', 'revoked');

// Email Status
define('EMAIL_SENT', 'sent');
define('EMAIL_FAILED', 'failed');
define('EMAIL_PENDING', 'pending');

// Default Settings
define('DEFAULT_TIMEZONE', 'UTC');
define('DEFAULT_CURRENCY', 'INR');
define('DEFAULT_NOTIFICATION_TIME', '09:00:00');
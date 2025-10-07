<?php
/**
 * Clients API Endpoint
 * Returns all clients with proper CORS headers
 */

// Enable error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Set CORS headers before any output
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, Accept, Origin');
header('Access-Control-Max-Age: 86400');
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

try {
    // Database connection for cPanel
    $host = 'localhost';
    $dbname = 'cybaemtech.net';
    $username = 'cybaemtech.net';
    $password = 'Cybaem@2025';

    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Handle GET request - fetch all clients
        
        // Check if clients table exists
        $stmt = $pdo->query("SHOW TABLES LIKE 'clients'");
        if ($stmt->rowCount() === 0) {
            throw new Exception('clients table does not exist');
        }

        // Get all clients
        $sql = "
            SELECT 
                id,
                user_id,
                name,
                phone,
                email,
                created_at,
                updated_at
            FROM clients
            ORDER BY created_at DESC
        ";

        $stmt = $pdo->prepare($sql);
        $stmt->execute();
        $clients = $stmt->fetchAll();

        // Format the data for frontend consumption
        $formattedClients = [];
        foreach ($clients as $client) {
            $formattedClients[] = [
                'id' => $client['id'] ?? '',
                'user_id' => $client['user_id'] ?? '',
                'name' => $client['name'] ?? '',
                'phone' => $client['phone'] ?? '',
                'email' => $client['email'] ?? '',
                'created_at' => $client['created_at'] ?? null,
                'updated_at' => $client['updated_at'] ?? null
            ];
        }

        // Return successful response
        echo json_encode([
            'success' => true,
            'data' => $formattedClients,
            'total_count' => count($formattedClients),
            'timestamp' => date('Y-m-d H:i:s'),
            'message' => 'Clients retrieved successfully'
        ]);

    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Handle POST request - create new client
        
        error_log("POST request received for client creation");
        
        $rawInput = file_get_contents('php://input');
        error_log("Raw input: " . $rawInput);
        
        $input = json_decode($rawInput, true);
        
        if (!$input) {
            error_log("Failed to decode JSON input");
            http_response_code(400);
            echo json_encode([
                'success' => false, 
                'error' => 'Invalid JSON input',
                'raw_input' => $rawInput,
                'json_error' => json_last_error_msg()
            ]);
            exit;
        }

        error_log("Decoded input: " . print_r($input, true));

        // Validate required fields
        $name = trim($input['name'] ?? '');
        $phone = trim($input['phone'] ?? '');
        $email = trim($input['email'] ?? '');

        error_log("Validated fields - Name: $name, Phone: $phone, Email: $email");

        if (empty($name)) {
            error_log("Name validation failed");
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Name is required']);
            exit;
        }

        if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            error_log("Email validation failed: $email");
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid email format']);
            exit;
        }

        // Check for duplicate email if provided
        if (!empty($email)) {
            try {
                $stmt = $pdo->prepare("SELECT id FROM clients WHERE email = :email");
                $stmt->execute([':email' => $email]);
                if ($stmt->rowCount() > 0) {
                    error_log("Duplicate email found: $email");
                    http_response_code(400);
                    echo json_encode(['success' => false, 'error' => 'Email already exists']);
                    exit;
                }
            } catch (PDOException $e) {
                error_log("Email check failed: " . $e->getMessage());
                throw $e;
            }
        }

        // Get an existing user_id from the users table (foreign key constraint requirement)
        $stmt = $pdo->query("SELECT id FROM users LIMIT 1");
        $existingUser = $stmt->fetch();
        
        if (!$existingUser) {
            // If no users exist, we need to create one or use a default
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'error' => 'No users found in database. Cannot create client without valid user_id.',
                'timestamp' => date('Y-m-d H:i:s')
            ]);
            exit;
        }
        
        $userId = $existingUser['id'];
        error_log("Using existing User ID: $userId");

        // Insert new client - let database generate the ID
        $sql = "INSERT INTO clients (user_id, name, phone, email, created_at, updated_at) 
                VALUES (:user_id, :name, :phone, :email, CURRENT_TIMESTAMP(), CURRENT_TIMESTAMP())";
        
        try {
            $stmt = $pdo->prepare($sql);
            $result = $stmt->execute([
                ':user_id' => $userId,
                ':name' => $name,
                ':phone' => $phone,
                ':email' => $email
            ]);

            error_log("Insert result: " . ($result ? 'success' : 'failed'));
            error_log("Affected rows: " . $stmt->rowCount());

            if (!$result) {
                throw new Exception("Insert operation failed");
            }

            // Get the last inserted ID (database generated UUID)
            $clientId = $pdo->lastInsertId();
            
            // If lastInsertId doesn't work with UUIDs, find the latest client by user_id
            if (!$clientId) {
                $stmt = $pdo->prepare("SELECT id FROM clients WHERE user_id = :user_id ORDER BY created_at DESC LIMIT 1");
                $stmt->execute([':user_id' => $userId]);
                $result = $stmt->fetch();
                $clientId = $result['id'] ?? null;
            }

            if (!$clientId) {
                throw new Exception("Could not retrieve generated client ID");
            }

            // Return the created client
            $stmt = $pdo->prepare("SELECT * FROM clients WHERE id = :id");
            $stmt->execute([':id' => $clientId]);
            $newClient = $stmt->fetch();

            error_log("Created client: " . print_r($newClient, true));

            echo json_encode([
                'success' => true,
                'data' => $newClient,
                'message' => 'Client created successfully',
                'timestamp' => date('Y-m-d H:i:s')
            ]);

        } catch (PDOException $e) {
            error_log("Database insert error: " . $e->getMessage());
            error_log("SQL: $sql");
            error_log("Parameters: " . print_r([
                ':user_id' => $userId,
                ':name' => $name,
                ':phone' => $phone,
                ':email' => $email
            ], true));
            throw $e;
        }

    } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Handle PUT request - update client
        
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Client ID is required']);
            exit;
        }

        $clientId = $input['id'];
        $name = trim($input['name'] ?? '');
        $phone = trim($input['phone'] ?? '');
        $email = trim($input['email'] ?? '');

        if (empty($name)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Name is required']);
            exit;
        }

        if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid email format']);
            exit;
        }

        // Update client
        $sql = "UPDATE clients SET name = :name, phone = :phone, email = :email, updated_at = CURRENT_TIMESTAMP() 
                WHERE id = :id";
        
        $stmt = $pdo->prepare($sql);
        $result = $stmt->execute([
            ':id' => $clientId,
            ':name' => $name,
            ':phone' => $phone,
            ':email' => $email
        ]);

        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['success' => false, 'error' => 'Client not found']);
            exit;
        }

        // Return the updated client
        $stmt = $pdo->prepare("SELECT * FROM clients WHERE id = :id");
        $stmt->execute([':id' => $clientId]);
        $updatedClient = $stmt->fetch();

        echo json_encode([
            'success' => true,
            'data' => $updatedClient,
            'message' => 'Client updated successfully'
        ]);

    } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
        // Handle DELETE request - delete client
        
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Client ID is required']);
            exit;
        }

        $clientId = $input['id'];

        // Delete client
        $sql = "DELETE FROM clients WHERE id = :id";
        $stmt = $pdo->prepare($sql);
        $result = $stmt->execute([':id' => $clientId]);

        if ($stmt->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['success' => false, 'error' => 'Client not found']);
            exit;
        }

        echo json_encode([
            'success' => true,
            'message' => 'Client deleted successfully'
        ]);

    } else {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    }

} catch (PDOException $e) {
    error_log("Clients API Database Error: " . $e->getMessage());
    error_log("Error Code: " . $e->getCode());
    error_log("Error Info: " . print_r($e->errorInfo ?? [], true));
    error_log("Request method: " . ($_SERVER['REQUEST_METHOD'] ?? 'unknown'));
    error_log("Host: $host, Database: $dbname, Username: $username");
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database connection failed',
        'message' => $e->getMessage(),
        'error_code' => $e->getCode(),
        'error_info' => $e->errorInfo ?? null,
        'debug_info' => [
            'host' => $host,
            'database' => $dbname,
            'username' => $username,
            'php_version' => phpversion(),
            'method' => $_SERVER['REQUEST_METHOD'] ?? 'unknown',
            'timestamp' => date('Y-m-d H:i:s'),
            'request_uri' => $_SERVER['REQUEST_URI'] ?? '',
            'content_type' => $_SERVER['CONTENT_TYPE'] ?? ''
        ],
        'timestamp' => date('Y-m-d H:i:s')
    ]);
} catch (Exception $e) {
    error_log("Clients API Error: " . $e->getMessage());
    error_log("Request method: " . ($_SERVER['REQUEST_METHOD'] ?? 'unknown'));
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Internal server error',
        'message' => $e->getMessage(),
        'debug_info' => [
            'method' => $_SERVER['REQUEST_METHOD'] ?? 'unknown',
            'php_version' => phpversion(),
            'timestamp' => date('Y-m-d H:i:s'),
            'request_uri' => $_SERVER['REQUEST_URI'] ?? '',
            'content_type' => $_SERVER['CONTENT_TYPE'] ?? ''
        ],
        'timestamp' => date('Y-m-d H:i:s')
    ]);
}
?>
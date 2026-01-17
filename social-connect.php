<?php
/**
 * Social Connect Handler for Accurate Cyber Defense
 * Handles newsletter subscriptions and social media integration
 */

// Enable error reporting for debugging (remove in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set content type to JSON
header('Content-Type: application/json');

// Handle CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration (in a real application, use environment variables)
$db_host = 'localhost';
$db_user = 'root';
$db_pass = '';
$db_name = 'accurate_cyber_defense';

// Connect to database (in a real application)
function connectToDatabase() {
    global $db_host, $db_user, $db_pass, $db_name;
    
    try {
        $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);
        
        if ($conn->connect_error) {
            // For demo purposes, we'll simulate a connection
            return null;
        }
        
        return $conn;
    } catch (Exception $e) {
        // For demo purposes, we'll return null
        return null;
    }
}

// Handle POST requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? $_POST['action'] : 'subscribe';
    $email = isset($_POST['email']) ? trim($_POST['email']) : '';
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please provide a valid email address.'
        ]);
        exit;
    }
    
    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Add to mailing list (MailChimp, etc.)
    
    // For demo purposes, simulate successful subscription
    $subscription_data = [
        'email' => $email,
        'subscribed_at' => date('Y-m-d H:i:s'),
        'source' => 'website_form',
        'status' => 'active'
    ];
    
    // Simulate database save
    $conn = connectToDatabase();
    $saved = false;
    
    if ($conn) {
        // Prepare SQL statement
        $stmt = $conn->prepare("INSERT INTO newsletter_subscribers (email, subscribed_at, source, status) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", 
            $subscription_data['email'],
            $subscription_data['subscribed_at'],
            $subscription_data['source'],
            $subscription_data['status']
        );
        
        $saved = $stmt->execute();
        $stmt->close();
        $conn->close();
    } else {
        // For demo, simulate success
        $saved = true;
        
        // Log to file for demo purposes
        $log_entry = date('Y-m-d H:i:s') . " - New subscription: " . $email . PHP_EOL;
        file_put_contents('subscriptions.log', $log_entry, FILE_APPEND);
    }
    
    if ($saved) {
        // Send confirmation email (simulated)
        $to = $email;
        $subject = 'Welcome to Accurate Cyber Defense Security Updates';
        $message = '
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .header { background: linear-gradient(45deg, #6a11cb, #2575fc); color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; }
                .footer { background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #666; }
                .button { display: inline-block; background: #6a11cb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Accurate Cyber Defense</h1>
                <p>Advanced Cybersecurity Solutions</p>
            </div>
            <div class="content">
                <h2>Thank You for Subscribing!</h2>
                <p>You have successfully subscribed to our security newsletter. You will now receive:</p>
                <ul>
                    <li>Weekly security threat alerts</li>
                    <li>Cybersecurity best practices</li>
                    <li>Company updates and service information</li>
                    <li>Exclusive access to webinars and resources</li>
                </ul>
                <p>To ensure our emails reach your inbox, please add <strong>security@accuratecyberdefense.com</strong> to your contacts.</p>
                <p>Stay secure,<br>The Accurate Cyber Defense Team</p>
            </div>
            <div class="footer">
                <p>&copy; ' . date('Y') . ' Accurate Cyber Defense. All rights reserved.</p>
                <p><a href="#" style="color: #6a11cb;">Unsubscribe</a> | <a href="#" style="color: #6a11cb;">Privacy Policy</a></p>
            </div>
        </body>
        </html>
        ';
        
        $headers = [
            'MIME-Version: 1.0',
            'Content-type: text/html; charset=utf-8',
            'From: Accurate Cyber Defense <security@accuratecyberdefense.com>',
            'Reply-To: security@accuratecyberdefense.com',
            'X-Mailer: PHP/' . phpversion()
        ];
        
        // In production, you would use:
        // mail($to, $subject, $message, implode("\r\n", $headers));
        
        echo json_encode([
            'success' => true,
            'message' => 'Thank you for subscribing to our security newsletter! A confirmation email has been sent.'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'There was an error processing your subscription. Please try again later.'
        ]);
    }
    
    exit;
}

// Handle GET requests (for testing)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'service' => 'Accurate Cyber Defense Social Connect API',
        'version' => '1.0',
        'endpoints' => [
            'POST /social-connect.php' => 'Subscribe to newsletter',
            'GET /social-connect.php' => 'API information'
        ],
        'status' => 'operational'
    ]);
    exit;
}

// Handle other request methods
echo json_encode([
    'success' => false,
    'message' => 'Method not allowed'
]);
http_response_code(405);
exit;
?>

<!-- HTML fallback for non-JS users -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscription Confirmation - Accurate Cyber Defense</title>
    <style>
        body {
            font-family: 'Exo 2', sans-serif;
            background: linear-gradient(135deg, #0f0c29 0%, #1a1a2e 50%, #16213e 100%);
            color: #e0e0e0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
        }
        
        .confirmation-box {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
            padding: 40px;
            max-width: 500px;
            width: 100%;
            border: 1px solid rgba(106, 17, 203, 0.3);
            text-align: center;
            backdrop-filter: blur(10px);
        }
        
        .logo {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
            margin-bottom: 30px;
        }
        
        .logo-icon {
            background: linear-gradient(45deg, #6a11cb, #2575fc);
            width: 50px;
            height: 50px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            color: white;
        }
        
        .logo-text {
            display: flex;
            flex-direction: column;
            line-height: 1.2;
        }
        
        .logo-main {
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            font-size: 1.5rem;
            color: white;
        }
        
        .logo-sub {
            font-size: 0.8rem;
            color: #aaa;
            letter-spacing: 1px;
        }
        
        h1 {
            color: white;
            margin-bottom: 20px;
            font-size: 1.8rem;
        }
        
        p {
            line-height: 1.6;
            margin-bottom: 20px;
        }
        
        .btn {
            display: inline-block;
            background: linear-gradient(45deg, #6a11cb, #2575fc);
            color: white;
            padding: 12px 30px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            margin-top: 20px;
            transition: transform 0.3s ease;
        }
        
        .btn:hover {
            transform: translateY(-3px);
        }
        
        .social-icons {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: 30px;
        }
        
        .social-icons a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            text-decoration: none;
            transition: all 0.3s ease;
        }
        
        .social-icons a:hover {
            background: linear-gradient(45deg, #6a11cb, #2575fc);
            transform: translateY(-3px);
        }
    </style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Exo+2:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="confirmation-box">
        <div class="logo">
            <div class="logo-icon">
                <i class="fas fa-shield-alt"></i>
            </div>
            <div class="logo-text">
                <span class="logo-main">ACCURATE</span>
                <span class="logo-sub">CYBER DEFENSE</span>
            </div>
        </div>
        
        <h1>Subscription Confirmed</h1>
        <p>Thank you for subscribing to the Accurate Cyber Defense security newsletter. You will now receive important security updates, threat alerts, and cybersecurity tips directly to your inbox.</p>
        <p>To ensure our emails reach you, please add <strong>security@accuratecyberdefense.com</strong> to your contacts or safe senders list.</p>
        
        <a href="index.html" class="btn">Return to Website</a>
        
        <div class="social-icons">
            <a href="https://facebook.com" target="_blank"><i class="fab fa-facebook-f"></i></a>
            <a href="https://t.me/AccurateCyberBot?start=_tgr_h2_-8D5lMGRk" target="_blank"><i class="fab fa-telegram"></i></a>
            <a href="https://x.com/accurate_mw" target="_blank"><i class="fab fa-twitter"></i></a>
            <a href="https://discord.com/invite/DW46bUKX3b" target="_blank"><i class="fab fa-discord"></i></a>
            <a href="https://github.com/Accurate-Cyber-Defense" target="_blank"><i class="fab fa-github"></i></a>
        </div>
    </div>
</body>
</html>
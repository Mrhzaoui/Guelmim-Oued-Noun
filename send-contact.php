<?php
/**
 * Contact Form Handler - Guelmim Oued-Noun Investor Day
 * Professional PHP email sender with validation and security
 */

// Set JSON header for API responses
header('Content-Type: application/json; charset=utf-8');

// Enable error reporting for development (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 0);

// CORS Headers (allow requests from your domain)
header('Access-Control-Allow-Origin: *'); // Change to your domain in production
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Méthode non autorisée. Utilisez POST.'
    ]);
    exit;
}

/**
 * Configuration
 */
define('RECIPIENT_EMAIL', 'contact@guelmimouednouninvestorday.com');
define('RECIPIENT_NAME', 'Guelmim Oued-Noun Investor Day');
define('FROM_EMAIL', 'noreply@guelmimouednouninvestorday.com'); // Change to your domain email
define('MAX_MESSAGE_LENGTH', 5000);
define('RATE_LIMIT_MINUTES', 5); // Minutes between submissions from same IP

/**
 * Rate Limiting (Simple file-based implementation)
 */
function checkRateLimit() {
    $ip = $_SERVER['REMOTE_ADDR'];
    $lockFile = sys_get_temp_dir() . '/contact_' . md5($ip) . '.lock';
    
    if (file_exists($lockFile)) {
        $lastSubmission = (int)file_get_contents($lockFile);
        $timeDiff = time() - $lastSubmission;
        
        if ($timeDiff < (RATE_LIMIT_MINUTES * 60)) {
            $remainingMinutes = ceil((RATE_LIMIT_MINUTES * 60 - $timeDiff) / 60);
            return [
                'allowed' => false,
                'message' => "Veuillez attendre {$remainingMinutes} minute(s) avant de renvoyer un message."
            ];
        }
    }
    
    // Save current timestamp
    file_put_contents($lockFile, time());
    
    return ['allowed' => true];
}

/**
 * Input Sanitization
 */
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

/**
 * Email Validation
 */
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Phone Validation (International format)
 */
function validatePhone($phone) {
    if (empty($phone)) return true; // Optional field
    // Allow international formats: +212612345678, 0612345678, etc.
    return preg_match('/^[\+]?[0-9\s\-\(\)]{10,}$/', $phone);
}

/**
 * Main Processing
 */
try {
    // Check rate limit
    $rateLimitCheck = checkRateLimit();
    if (!$rateLimitCheck['allowed']) {
        http_response_code(429);
        echo json_encode([
            'success' => false,
            'message' => $rateLimitCheck['message']
        ]);
        exit;
    }
    
    // Get POST data (handle both form-data and JSON)
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    
    if (strpos($contentType, 'application/json') !== false) {
        $rawData = file_get_contents('php://input');
        $postData = json_decode($rawData, true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception('Invalid JSON data');
        }
    } else {
        $postData = $_POST;
    }
    
    // Extract and sanitize inputs
    $name = sanitizeInput($postData['name'] ?? '');
    $email = sanitizeInput($postData['email'] ?? '');
    $organisme = sanitizeInput($postData['organisme'] ?? '');
    $phone = sanitizeInput($postData['phone'] ?? '');
    $subject = sanitizeInput($postData['subject'] ?? '');
    $message = sanitizeInput($postData['message'] ?? '');
    
    // Validation
    $errors = [];
    
    if (empty($name)) {
        $errors['name'] = 'Le nom est obligatoire';
    } elseif (strlen($name) < 2) {
        $errors['name'] = 'Le nom doit contenir au moins 2 caractères';
    }
    
    if (empty($email)) {
        $errors['email'] = 'L\'email est obligatoire';
    } elseif (!validateEmail($email)) {
        $errors['email'] = 'Veuillez entrer une adresse email valide';
    }
    
    if (!empty($phone) && !validatePhone($phone)) {
        $errors['phone'] = 'Format de téléphone invalide';
    }
    
    if (empty($subject)) {
        $errors['subject'] = 'L\'objet est obligatoire';
    } elseif (strlen($subject) < 3) {
        $errors['subject'] = 'L\'objet doit contenir au moins 3 caractères';
    }
    
    if (empty($message)) {
        $errors['message'] = 'Le message est obligatoire';
    } elseif (strlen($message) < 10) {
        $errors['message'] = 'Le message doit contenir au moins 10 caractères';
    } elseif (strlen($message) > MAX_MESSAGE_LENGTH) {
        $errors['message'] = 'Le message est trop long (maximum ' . MAX_MESSAGE_LENGTH . ' caractères)';
    }
    
    // Return validation errors
    if (!empty($errors)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Veuillez corriger les erreurs',
            'errors' => $errors
        ]);
        exit;
    }
    
    // Build email content
    $emailSubject = "[Contact Website] " . $subject;
    
    // HTML Email Body
    $htmlBody = "
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%); color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
            .field { margin-bottom: 15px; }
            .field strong { color: #1e3a8a; }
            .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>Nouveau message de contact</h2>
                <p>Guelmim Oued-Noun Investor Day</p>
            </div>
            <div class='content'>
                <div class='field'>
                    <strong>Nom:</strong> {$name}
                </div>
                <div class='field'>
                    <strong>Email:</strong> <a href='mailto:{$email}'>{$email}</a>
                </div>";
    
    if (!empty($organisme)) {
        $htmlBody .= "
                <div class='field'>
                    <strong>Organisme:</strong> {$organisme}
                </div>";
    }
    
    if (!empty($phone)) {
        $htmlBody .= "
                <div class='field'>
                    <strong>Téléphone:</strong> {$phone}
                </div>";
    }
    
    $htmlBody .= "
                <div class='field'>
                    <strong>Objet:</strong> {$subject}
                </div>
                <div class='field'>
                    <strong>Message:</strong>
                    <p style='background: white; padding: 15px; border-left: 4px solid #2563eb;'>" . nl2br($message) . "</p>
                </div>
                <div class='field' style='color: #666; font-size: 12px;'>
                    <strong>Date:</strong> " . date('d/m/Y H:i:s') . "<br>
                    <strong>IP:</strong> " . $_SERVER['REMOTE_ADDR'] . "
                </div>
            </div>
            <div class='footer'>
                <p>Cet email a été envoyé depuis le formulaire de contact du site<br>
                Guelmim Oued-Noun Investor Day 2026</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Plain text version (fallback)
    $textBody = "Nouveau message de contact\n\n";
    $textBody .= "Nom: {$name}\n";
    $textBody .= "Email: {$email}\n";
    if (!empty($organisme)) $textBody .= "Organisme: {$organisme}\n";
    if (!empty($phone)) $textBody .= "Téléphone: {$phone}\n";
    $textBody .= "Objet: {$subject}\n\n";
    $textBody .= "Message:\n{$message}\n\n";
    $textBody .= "---\n";
    $textBody .= "Date: " . date('d/m/Y H:i:s') . "\n";
    $textBody .= "IP: " . $_SERVER['REMOTE_ADDR'] . "\n";
    
    // Email Headers
    $boundary = md5(time());
    
    $headers = [];
    $headers[] = "From: " . RECIPIENT_NAME . " <" . FROM_EMAIL . ">";
    $headers[] = "Reply-To: {$name} <{$email}>";
    $headers[] = "MIME-Version: 1.0";
    $headers[] = "Content-Type: multipart/alternative; boundary=\"{$boundary}\"";
    $headers[] = "X-Mailer: PHP/" . phpversion();
    
    // Build multipart message
    $emailBody = "--{$boundary}\r\n";
    $emailBody .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $emailBody .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $emailBody .= $textBody . "\r\n\r\n";
    
    $emailBody .= "--{$boundary}\r\n";
    $emailBody .= "Content-Type: text/html; charset=UTF-8\r\n";
    $emailBody .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $emailBody .= $htmlBody . "\r\n\r\n";
    
    $emailBody .= "--{$boundary}--";
    
    // Send email
    $mailSent = mail(
        RECIPIENT_EMAIL,
        $emailSubject,
        $emailBody,
        implode("\r\n", $headers)
    );
    
    if ($mailSent) {
        // Log success (optional)
        error_log("Contact form submitted successfully from: {$email}");
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.'
        ]);
    } else {
        throw new Exception('Erreur lors de l\'envoi de l\'email');
    }
    
} catch (Exception $e) {
    error_log("Contact form error: " . $e->getMessage());
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer plus tard.'
    ]);
}

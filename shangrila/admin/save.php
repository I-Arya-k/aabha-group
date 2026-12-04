<?php
/**
 * save.php
 * Receives the edited content from admin.html and writes it straight
 * to content.json on the server — this is what makes the "Save to
 * site" button in the admin panel work without any download/upload step.
 *
 * Requires PHP, which XAMPP includes automatically, and which almost
 * all shared web hosting (cPanel, etc.) also supports.
 */

header('Content-Type: application/json');

// Must match the PASSWORD constant near the top of admin.html's <script>.
// This is a light barrier, not real authentication (same caveat as the
// admin panel's login screen) — anyone who can view admin.html's source
// can see this value. Change both together if you update the password.
$EXPECTED_PASSWORD = "shangrila2026";

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if ($payload === null || !isset($payload['password']) || !isset($payload['data'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Malformed request.']);
    exit;
}

if (!hash_equals($EXPECTED_PASSWORD, $payload['password'])) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Incorrect password.']);
    exit;
}

$data = $payload['data'];
$json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

if ($json === false) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Could not encode data as JSON.']);
    exit;
}

$targetFile = dirname(__DIR__) . '/data/content.json';
$backupFile = dirname(__DIR__) . '/data/content.backup.json';

// Keep a rolling one-step backup in case a save goes wrong.
if (file_exists($targetFile)) {
    @copy($targetFile, $backupFile);
}

$written = @file_put_contents($targetFile, $json);

if ($written === false) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Could not write content.json. Check that this folder is writable by the web server.'
    ]);
    exit;
}

echo json_encode(['success' => true, 'bytesWritten' => $written]);

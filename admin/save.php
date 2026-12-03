<?php
/**
 * save.php — Aabha Group Pvt. Ltd.
 * Writes edited content directly to data/content.json on the server.
 */

header('Content-Type: application/json');

$EXPECTED_PASSWORD = "aabha2026";

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if ($payload === null || !isset($payload['password']) || !isset($payload['data'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Malformed request.']);
    exit;
}

if (!hash_equals($EXPECTED_PASSWORD, (string) $payload['password'])) {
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

// Keep rolling backup
if (file_exists($targetFile)) {
    @copy($targetFile, $backupFile);
}

$written = @file_put_contents($targetFile, $json);

if ($written === false) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Could not write content.json. Verify that the data/ directory has write permissions.'
    ]);
    exit;
}

echo json_encode(['success' => true, 'bytesWritten' => $written]);

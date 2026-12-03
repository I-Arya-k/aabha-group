<?php
/**
 * upload.php — Aabha Group Pvt. Ltd.
 * Receives uploaded media from admin panel and stores in /uploads/
 */

header('Content-Type: application/json');

$EXPECTED_PASSWORD = "aabha2026";

if (!isset($_POST['password']) || !hash_equals($EXPECTED_PASSWORD, (string) $_POST['password'])) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Incorrect password.']);
    exit;
}

if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'No file received or upload error.']);
    exit;
}

$file = $_FILES['file'];

$extToMime = [
    'jpg'  => ['image/jpeg'],
    'jpeg' => ['image/jpeg'],
    'png'  => ['image/png'],
    'webp' => ['image/webp'],
    'gif'  => ['image/gif'],
    'mp4'  => ['video/mp4'],
    'webm' => ['video/webm'],
];

$origExt = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if ($origExt === 'jpeg') { $origExt = 'jpg'; }

if (!isset($extToMime[$origExt])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Only JPG, PNG, WEBP, GIF images or MP4/WEBM videos are allowed.']);
    exit;
}

$mime = null;
if (function_exists('finfo_open')) {
    $finfo = @finfo_open(FILEINFO_MIME_TYPE);
    if ($finfo) {
        $mime = @finfo_file($finfo, $file['tmp_name']) ?: null;
        finfo_close($finfo);
    }
}
if (!$mime && !empty($file['type'])) {
    $mime = $file['type'];
}

if ($mime && !in_array($mime, $extToMime[$origExt], true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'File type verification failed.']);
    exit;
}

$isVideo = in_array($origExt, ['mp4', 'webm'], true);
$maxBytes = $isVideo ? (25 * 1024 * 1024) : (8 * 1024 * 1024);
if ($file['size'] > $maxBytes) {
    http_response_code(400);
    $limitLabel = $isVideo ? '25MB' : '8MB';
    echo json_encode(['success' => false, 'error' => "File size exceeds {$limitLabel}."]);
    exit;
}

$uploadDir = dirname(__DIR__) . '/uploads';

if (!is_dir($uploadDir)) {
    @mkdir($uploadDir, 0755, true);
}

if (!is_dir($uploadDir) || !is_writable($uploadDir)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'The uploads/ folder does not exist or is not writable on the server.']);
    exit;
}

$prefix = $isVideo ? 'vid_' : 'img_';
try {
    $randomBytes = bin2hex(random_bytes(4));
} catch (Exception $e) {
    $randomBytes = substr(md5(uniqid('', true)), 0, 8);
}
$newFilename = sprintf('%s%s_%s.%s', $prefix, date('Ymd_His'), $randomBytes, $origExt);
$targetPath = $uploadDir . '/' . $newFilename;

if (!@move_uploaded_file($file['tmp_name'], $targetPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to save file to server storage.']);
    exit;
}

$publicUrl = 'uploads/' . $newFilename;

echo json_encode([
    'success' => true,
    'url' => $publicUrl,
    'filename' => $newFilename,
    'size' => $file['size']
]);

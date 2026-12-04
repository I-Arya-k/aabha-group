<?php
/**
 * upload.php
 * Receives an image file from admin.html's "Upload from computer" buttons,
 * saves it into /uploads on the server, and returns the URL to store in
 * content.json. Requires PHP (same as save.php).
 */

header('Content-Type: application/json');

// Must match the PASSWORD constant near the top of admin.html's <script>,
// and $EXPECTED_PASSWORD in save.php.
$EXPECTED_PASSWORD = "shangrila2026";

if (!isset($_POST['password']) || !hash_equals($EXPECTED_PASSWORD, (string) $_POST['password'])) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Incorrect password.']);
    exit;
}

if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'No file was received.']);
    exit;
}

$file = $_FILES['file'];

// Extension -> allowed MIME types (a file must match by extension AND by
// either its own declared type or PHP's best-effort detection). This avoids
// depending on the "fileinfo" PHP extension, which isn't always enabled by
// default on every server/XAMPP install.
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

// Try fileinfo if it's available (most accurate), otherwise fall back to
// the browser-supplied Content-Type for the upload. If neither is available,
// we trust the file extension alone — this whole block is best-effort and
// never fatal, since not every server has the "fileinfo" extension enabled.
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
    echo json_encode(['success' => false, 'error' => 'Only JPG, PNG, WEBP, GIF images or MP4/WEBM videos are allowed.']);
    exit;
}

$ext = $origExt;

// Images: 5MB limit. Videos (hero background clip): 25MB — keep hero clips
// short and compressed so the homepage still loads fast; this is a ceiling,
// not a target.
$isVideo = in_array($origExt, ['mp4', 'webm'], true);
$maxBytes = $isVideo ? (25 * 1024 * 1024) : (5 * 1024 * 1024);
if ($file['size'] > $maxBytes) {
    http_response_code(400);
    $limitLabel = $isVideo ? '25MB' : '5MB';
    echo json_encode(['success' => false, 'error' => "File is larger than {$limitLabel}."]);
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
$safeName = $prefix . date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
$destPath = $uploadDir . '/' . $safeName;

if (!move_uploaded_file($file['tmp_name'], $destPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Could not save the uploaded file.']);
    exit;
}

echo json_encode(['success' => true, 'url' => '/uploads/' . $safeName]);

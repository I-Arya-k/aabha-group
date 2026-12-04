<?php
// Shared content.json reader. Included by header.php and footer.php so
// the navbar, logo, topbar and footer can be rendered server-side —
// no flash of placeholder text while JS loads.
if (!isset($SITE_CONTENT)) {
    $__contentPath = __DIR__ . '/../data/content.json';
    $SITE_CONTENT = file_exists($__contentPath)
        ? json_decode(file_get_contents($__contentPath), true)
        : [];
    if (!is_array($SITE_CONTENT)) $SITE_CONTENT = [];
}

/**
 * Look up a dotted path in the site content, e.g. sc('site.logoImage', '').
 */
function sc($path, $default = ''){
    global $SITE_CONTENT;
    $val = $SITE_CONTENT;
    foreach (explode('.', $path) as $key) {
        if (is_array($val) && array_key_exists($key, $val)) {
            $val = $val[$key];
        } else {
            return $default;
        }
    }
    return $val;
}

function sc_e($path, $default = ''){
    echo htmlspecialchars((string) sc($path, $default), ENT_QUOTES, 'UTF-8');
}

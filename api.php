<?php
// Papers database API — Made by CodeHours (codehours.online)
// Questions + paper state auto-save here. Write/read need the owner key
// (only its SHA-256 hash is stored in this file).
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$KEY_HASH = 'REPLACE_WITH_SHA256_OF_YOUR_KEY'; // hash('sha256', your key)
$action = $_GET['action'] ?? '';

function private_dir() {
    $candidates = [dirname(__DIR__) . '/papers_private', __DIR__ . '/papers_private'];
    foreach ($candidates as $d) {
        if (is_dir($d) || @mkdir($d, 0700, true)) {
            if (is_writable($d)) return $d;
        }
    }
    return null;
}
function out($data, $code = 200) { http_response_code($code); echo json_encode($data); exit; }

// --- storage layer ---
$dir = private_dir();
if (!$dir) out(['ok'=>false,'error'=>'storage_unavailable'], 500);
$useSqlite = in_array('sqlite', PDO::getAvailableDrivers(), true);
$pdo = null; $jsonFile = $dir . '/papers-db.json';
if ($useSqlite) {
    try {
        $pdo = new PDO('sqlite:' . $dir . '/papers.db');
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->exec("CREATE TABLE IF NOT EXISTS questions (id TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)");
        $pdo->exec("CREATE TABLE IF NOT EXISTS users (username TEXT PRIMARY KEY, display TEXT NOT NULL, created_at INTEGER NOT NULL)");
        $cols = $pdo->query("PRAGMA table_info(questions)")->fetchAll(PDO::FETCH_COLUMN, 1);
        if (!in_array('owner', $cols, true)) $pdo->exec("ALTER TABLE questions ADD COLUMN owner TEXT NOT NULL DEFAULT ''");
        $pdo->exec("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)");
        $pdo->exec("CREATE TABLE IF NOT EXISTS attempts (ip TEXT PRIMARY KEY, fails INTEGER NOT NULL, last INTEGER NOT NULL)");
    } catch (Exception $e) { $useSqlite = false; $pdo = null; }
}
function json_load($f) {
    if (!file_exists($f)) return ['questions'=>[], 'state'=>null, 'attempts'=>[], 'users'=>[], 'states'=>[]];
    $d = json_decode(file_get_contents($f), true);
    return is_array($d) ? $d + ['questions'=>[], 'state'=>null, 'attempts'=>[], 'users'=>[], 'states'=>[]] : ['questions'=>[], 'state'=>null, 'attempts'=>[], 'users'=>[], 'states'=>[]];
}
function json_save($f, $data) {
    $tmp = $f . '.tmp';
    $fp = fopen($tmp, 'c');
    if (!$fp) return false;
    flock($fp, LOCK_EX); ftruncate($fp, 0); fwrite($fp, json_encode($data)); fflush($fp); flock($fp, LOCK_UN); fclose($fp);
    return rename($tmp, $f);
}
function load_all($user = '') {
    global $useSqlite, $pdo, $jsonFile;
    if ($useSqlite) {
        $qs = [];
        $st = $pdo->prepare("SELECT data FROM questions WHERE owner=? OR owner=''");
        $st->execute([$user]);
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $row) $qs[] = json_decode($row['data'], true);
        $st = $pdo->prepare("SELECT v FROM kv WHERE k=?"); $st->execute(['state:' . $user]);
        $v = $st->fetchColumn();
        return ['questions'=>$qs, 'state'=>$v ? json_decode($v, true) : null];
    }
    $d = json_load($jsonFile);
    $qs = array_values(array_filter($d['questions'], function($q) use ($user) {
        return !isset($q['_owner']) || $q['_owner'] === '' || $q['_owner'] === $user;
    }));
    foreach ($qs as &$q) unset($q['_owner']);
    return ['questions'=>$qs, 'state'=>$d['states'][$user] ?? null];
}
function make_backup() {
    global $useSqlite, $pdo, $jsonFile, $dir;
    $bdir = $dir . '/backups';
    if (!is_dir($bdir)) @mkdir($bdir, 0700, true);
    if (!is_dir($bdir)) return;
    $stamp = date('Ymd-His');
    if ($useSqlite) {
        try { $pdo->exec("VACUUM INTO '" . $bdir . "/papers-" . $stamp . ".db'"); } catch (Exception $e) {}
    } elseif (file_exists($jsonFile)) {
        @copy($jsonFile, $bdir . '/papers-' . $stamp . '.json');
    }
    $files = glob($bdir . '/papers-*'); sort($files);
    while (count($files) > 30) { @unlink(array_shift($files)); }
}
function save_all($questions, $state, $user = '') {
    global $useSqlite, $pdo, $jsonFile;
    make_backup();
    if ($useSqlite) {
        $pdo->beginTransaction();
        $del = $pdo->prepare("DELETE FROM questions WHERE owner=? OR owner=''");
        $del->execute([$user]);
        $ins = $pdo->prepare("INSERT INTO questions (id, data, updated_at, owner) VALUES (?, ?, ?, ?)");
        foreach ($questions as $q) $ins->execute([$q['id'], json_encode($q), intval($q['updatedAt'] ?? time()*1000), $user]);
        $kv = $pdo->prepare("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v");
        $kv->execute(['state:' . $user, json_encode($state)]);
        $pdo->commit();
        return true;
    }
    $d = json_load($jsonFile);
    $others = array_values(array_filter($d['questions'], function($q) use ($user) {
        return isset($q['_owner']) && $q['_owner'] !== '' && $q['_owner'] !== $user;
    }));
    foreach ($questions as $q) { $q['_owner'] = $user; $others[] = $q; }
    $d['questions'] = $others; $d['states'][$user] = $state;
    return json_save($jsonFile, $d);
}
function find_user($username) {
    global $useSqlite, $pdo, $jsonFile;
    if ($useSqlite) {
        $st = $pdo->prepare("SELECT username, display FROM users WHERE username=?");
        $st->execute([$username]);
        $row = $st->fetch(PDO::FETCH_ASSOC);
        return $row ? ['username'=>$row['username'], 'display'=>$row['display']] : null;
    }
    $d = json_load($jsonFile);
    return $d['users'][$username] ?? null;
}
function create_user($username, $display) {
    global $useSqlite, $pdo, $jsonFile;
    if ($useSqlite) {
        $pdo->prepare("INSERT INTO users (username, display, created_at) VALUES (?, ?, ?)")
            ->execute([$username, $display, time()]);
        return true;
    }
    $d = json_load($jsonFile);
    $d['users'][$username] = ['username'=>$username, 'display'=>$display];
    return json_save($jsonFile, $d);
}
function attempt_check($ok) {
    global $useSqlite, $pdo, $jsonFile;
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    if ($useSqlite) {
        $st = $pdo->prepare("SELECT fails, last FROM attempts WHERE ip=?"); $st->execute([$ip]);
        $row = $st->fetch(PDO::FETCH_ASSOC);
        if ($row && $row['fails'] >= 10 && time() - $row['last'] < 900) out(['ok'=>false,'error'=>'locked_try_later'], 429);
        if ($ok) { $pdo->prepare("DELETE FROM attempts WHERE ip=?")->execute([$ip]); }
        else {
            $fails = ($row ? $row['fails'] : 0) + 1;
            $pdo->prepare("INSERT INTO attempts (ip, fails, last) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET fails=excluded.fails, last=excluded.last")
                ->execute([$ip, $fails, time()]);
        }
    } else {
        $d = json_load($jsonFile); $a = $d['attempts'][$ip] ?? ['fails'=>0,'last'=>0];
        if ($a['fails'] >= 10 && time() - $a['last'] < 900) out(['ok'=>false,'error'=>'locked_try_later'], 429);
        if ($ok) unset($d['attempts'][$ip]);
        else $d['attempts'][$ip] = ['fails'=>$a['fails']+1, 'last'=>time()];
        json_save($jsonFile, $d);
    }
}

if ($action === 'health') {
    if ($useSqlite) $n = intval($pdo->query("SELECT COUNT(*) FROM questions")->fetchColumn());
    else $n = count(json_load($jsonFile)['questions']);
    out(['ok'=>true,'backend'=>$useSqlite?'sqlite':'json','questions'=>$n]);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST);
    if ($host && $host !== explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) out(['ok'=>false,'error'=>'bad_origin'], 403);
}
$given = $_SERVER['HTTP_X_PAPERS_KEY'] ?? '';
$authed = $given !== '' && hash_equals($KEY_HASH, hash('sha256', $given));
attempt_check($authed);
if (!$authed) out(['ok'=>false,'error'=>'wrong_key'], 401);

if (($action === 'signup' || $action === 'signin') && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    $display = trim(preg_replace('/\s+/', ' ', $body['name'] ?? ''));
    $username = strtolower($display);
    if (strlen($display) < 3 || strlen($display) > 40) out(['ok'=>false,'error'=>'bad_name'], 400);
    $existing = find_user($username);
    if ($action === 'signup') {
        if ($existing) out(['ok'=>false,'error'=>'user_exists'], 409);
        create_user($username, $display);
        out(['ok'=>true,'user'=>['username'=>$username,'display'=>$display]]);
    }
    if (!$existing) out(['ok'=>false,'error'=>'not_found'], 404);
    out(['ok'=>true,'user'=>$existing]);
}
$user = strtolower(trim($_SERVER['HTTP_X_PAPERS_USER'] ?? ''));
if ($user === '' || !find_user($user)) out(['ok'=>false,'error'=>'no_user'], 401);
if ($action === 'load') {
    $all = load_all($user);
    out(['ok'=>true,'backend'=>$useSqlite?'sqlite':'json','questions'=>$all['questions'],'state'=>$all['state']]);
}
if ($action === 'sync' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    if (!is_array($body) || !isset($body['questions']) || !is_array($body['questions'])) out(['ok'=>false,'error'=>'bad_body'], 400);
    if (count($body['questions']) > 20000) out(['ok'=>false,'error'=>'too_many'], 413);
    $questions = [];
    foreach ($body['questions'] as $q) {
        if (is_array($q) && !empty($q['id']) && isset($q['text'])) $questions[] = $q;
    }
    $state = $body['state'] ?? null;
    if (!save_all($questions, $state, $user)) out(['ok'=>false,'error'=>'save_failed'], 500);
    out(['ok'=>true,'saved'=>count($questions),'at'=>date('c')]);
}
out(['ok'=>false,'error'=>'unknown_action'], 400);

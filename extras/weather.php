<?php
/**
 * 图片位天气接口（同源代理）
 * 按访客 IP 自动识别城市，返回当地实时天气
 */

define('WX_LAT', '22.9864');
define('WX_LON', '114.7196');
define('WX_LABEL', '惠东县');

define('WX_WEATHER_TTL', 1200);
define('WX_FAIL_TTL', 120);
define('WX_GEO_TTL', 604800);
define('WX_GEO_FAIL_TTL', 3600);
define('WX_UA', 'Mozilla/5.0 (compatible; RobesTheme/1.0)');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');

function wx_out($data)
{
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function wx_http($url, $timeout)
{
    if (!function_exists('curl_init')) return '';
    $ch = curl_init($url);
    curl_setopt_array($ch, array(
        CURLOPT_RETURNTRANSFER => 1,
        CURLOPT_TIMEOUT        => $timeout,
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_SSL_VERIFYPEER => 0,
        CURLOPT_SSL_VERIFYHOST => 0,
        CURLOPT_FOLLOWLOCATION => 1,
        CURLOPT_USERAGENT      => WX_UA,
    ));
    $body = curl_exec($ch);
    curl_close($ch);
    return is_string($body) ? $body : '';
}

function wx_cache_dir()
{
    static $dir = null;
    if ($dir !== null) return $dir;

    $cands = array(
        rtrim(sys_get_temp_dir(), '/') . '/robes-wx-cache',
        __DIR__ . '/wx-cache',
    );
    foreach ($cands as $c) {
        if (!is_dir($c) && !@mkdir($c, 0755, true) && !is_dir($c)) continue;
        if (is_writable($c)) { $dir = $c; return $dir; }
    }
    $dir = '';
    return $dir;
}

function wx_cache_read($key)
{
    $dir = wx_cache_dir();
    if ($dir === '') return null;
    $fp = @fopen($dir . '/' . $key . '.json', 'rb');
    if (!$fp) return null;
    $raw = stream_get_contents($fp);
    fclose($fp);
    $row = json_decode($raw, true);
    if (!is_array($row) || !isset($row['t'], $row['ttl'], $row['v'])) return null;
    if (time() - (int) $row['t'] > (int) $row['ttl']) return null;
    return $row['v'];
}

function wx_cache_write($key, $val, $ttl)
{
    $dir = wx_cache_dir();
    if ($dir === '') return;
    @file_put_contents(
        $dir . '/' . $key . '.json',
        json_encode(array('t' => time(), 'ttl' => $ttl, 'v' => $val), JSON_UNESCAPED_UNICODE),
        LOCK_EX
    );
}

function wx_wind($cur)
{
    $dirs = array('北', '东北', '东', '东南', '南', '西南', '西', '西北');
    $dir = '';
    if (isset($cur['winddirDegree']) && $cur['winddirDegree'] !== '') {
        $dir = $dirs[(int) round(((float) $cur['winddirDegree'] % 360) / 45) % 8];
    }

    $level = '';
    if (isset($cur['windspeedKmph']) && $cur['windspeedKmph'] !== '') {
        $bounds = array(1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118);
        $kmh = (float) $cur['windspeedKmph'];
        $grade = 12;
        foreach ($bounds as $i => $min) {
            if ($kmh < $min) { $grade = $i; break; }
        }
        $level = $grade . '级';
    }

    if ($dir === '') return $level;
    return $level === '' ? $dir . '风' : $dir . '风 ' . $level;
}

/**
 * 访客真实 IP：EdgeOne 连接 IP → X-Forwarded-For 首段 → REMOTE_ADDR
 * 只接受公网地址，内网/保留地址返回空串
 */
function wx_client_ip()
{
    $cands = array();
    if (!empty($_SERVER['HTTP_EO_CONNECTING_IP'])) {
        $cands[] = $_SERVER['HTTP_EO_CONNECTING_IP'];
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        foreach (explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']) as $part) {
            $cands[] = $part;
        }
    }
    if (!empty($_SERVER['HTTP_X_REAL_IP'])) {
        $cands[] = $_SERVER['HTTP_X_REAL_IP'];
    }
    if (!empty($_SERVER['REMOTE_ADDR'])) {
        $cands[] = $_SERVER['REMOTE_ADDR'];
    }

    foreach ($cands as $ip) {
        $ip = trim((string) $ip);
        if ($ip === '') continue;
        if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return $ip;
        }
    }
    return '';
}

/**
 * IP → 经纬度与城市名（中文），成功结果缓存 7 天，失败缓存 1 小时
 */
function wx_geo($ip)
{
    if ($ip === '') return null;

    $key = 'geo_' . md5($ip);
    $cached = wx_cache_read($key);
    if (is_array($cached)) {
        return empty($cached['ok']) ? null : $cached;
    }

    $geo = null;

    $raw = wx_http('https://ipwho.is/' . rawurlencode($ip) . '?lang=zh-CN', 5);
    if ($raw !== '') {
        $j = json_decode($raw, true);
        if (is_array($j) && !empty($j['success']) && isset($j['latitude'], $j['longitude'])) {
            $city = isset($j['city']) ? trim((string) $j['city']) : '';
            if ($city === '' && isset($j['region'])) {
                $city = trim((string) $j['region']);
            }
            $geo = array(
                'ok'   => true,
                'lat'  => (string) $j['latitude'],
                'lon'  => (string) $j['longitude'],
                'city' => $city,
            );
        }
    }

    if ($geo === null) {
        $raw = wx_http('https://ipapi.co/' . rawurlencode($ip) . '/json/', 5);
        if ($raw !== '') {
            $j = json_decode($raw, true);
            if (is_array($j) && empty($j['error']) && isset($j['latitude'], $j['longitude'])) {
                $city = isset($j['city']) ? trim((string) $j['city']) : '';
                if ($city === '' && isset($j['region'])) {
                    $city = trim((string) $j['region']);
                }
                $geo = array(
                    'ok'   => true,
                    'lat'  => (string) $j['latitude'],
                    'lon'  => (string) $j['longitude'],
                    'city' => $city,
                );
            }
        }
    }

    wx_cache_write($key, $geo === null ? array('ok' => false) : $geo, $geo === null ? WX_GEO_FAIL_TTL : WX_GEO_TTL);

    return $geo;
}

function wx_fetch_weather($lat, $lon, $label)
{
    $queries = array();
    if ($lat !== '' && $lon !== '') {
        $queries[] = $lat . ',' . $lon;
    }
    if ($label !== '') {
        $queries[] = $label;
    }

    foreach ($queries as $q) {
        $raw = wx_http('https://wttr.in/' . rawurlencode($q) . '?format=j1', 6);
        if ($raw === '') continue;
        $j = json_decode($raw, true);
        if (!is_array($j) || empty($j['current_condition'][0])) continue;
        $cur = $j['current_condition'][0];
        $temp = isset($cur['temp_C']) ? (string) $cur['temp_C'] : '';
        if ($temp === '') continue;
        return array(
            'temp'     => $temp,
            'code'     => isset($cur['weatherCode']) ? (string) $cur['weatherCode'] : '',
            'desc'     => isset($cur['weatherDesc'][0]['value']) ? (string) $cur['weatherDesc'][0]['value'] : '',
            'city'     => $label,
            'feels'    => isset($cur['FeelsLikeC']) ? (string) $cur['FeelsLikeC'] : '',
            'humidity' => isset($cur['humidity']) ? (string) $cur['humidity'] : '',
            'wind'     => wx_wind($cur),
        );
    }
    return array();
}

$geo = wx_geo(wx_client_ip());

$lat = $geo !== null ? $geo['lat'] : WX_LAT;
$lon = $geo !== null ? $geo['lon'] : WX_LON;
$label = ($geo !== null && $geo['city'] !== '') ? $geo['city'] : WX_LABEL;

$key = 'wx_' . md5(round((float) $lat, 2) . ',' . round((float) $lon, 2));

$weather = wx_cache_read($key);
if ($weather === null) {
    $weather = wx_fetch_weather($lat, $lon, $label);
    wx_cache_write($key, $weather, empty($weather) ? WX_FAIL_TTL : WX_WEATHER_TTL);
}

if (empty($weather)) wx_out(array('ok' => false));

/* 同一坐标可能对应多个城市名，缓存共享、城市名按当前访客覆盖 */
$weather['city'] = $label;

wx_out(array('ok' => true) + $weather);

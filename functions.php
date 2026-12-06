<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

if (!defined('ROBES_ASSET_VER')) define('ROBES_ASSET_VER', '2.3.38');

function themeConfig($form) {
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('blogName', null, '', _t('博客名称'), _t('显示在顶栏左侧')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('logoImage', null, '', _t('Logo图片'), _t('填写图片URL，留空显示首字')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('logoOnly', array('0' => '显示标题', '1' => '只显示Logo'), '0', _t('侧栏/顶栏标题'), _t('只显示Logo时隐藏站点标题文字')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('footerText', null, '', _t('底部版权')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('icpText', null, '', _t('备案信息'), _t('如：粤ICP备12345678号')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('accentColor', null, '#94c8d8', _t('强调色'), _t('如 #94c8d8')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('bgColor', null, '#E0E5EB', _t('背景色')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('glassBlur', null, '20px', _t('模糊度'), _t('如 16px、20px')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('glassOpacity', null, '0.45', _t('透明度'), _t('0-1之间')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('sidebarWidth', null, '230', _t('侧边栏宽度'), _t('单位px')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('cardStyle', array('social' => '社交风格', 'simple' => '简约风格'), 'social', _t('卡片风格')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enablePJAX', array('1' => '开启', '0' => '关闭'), '1', _t('PJAX无刷新')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableCommentVerify', array('1' => '开启', '0' => '关闭'), '1', _t('评论验证'), _t('前台无感人机验证，增加机器人提交成本')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableLightbox', array('1' => '开启', '0' => '关闭'), '1', _t('图片灯箱')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('showImageCount', array('9' => '最多9张', '6' => '最多6张', '4' => '最多4张', '0' => '不限制'), '9', _t('首页图片数量')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('galleryCategoryId', null, '6', _t('相册分类ID'), _t('相册页面显示哪个分类下的文章')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('stickyPostIds', null, '', _t('置顶文章ID'), _t('填写文章ID，多个用英文逗号分隔，如：1,3,5')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableHitokoto', array('1' => '开启', '0' => '关闭'), '1', _t('首页一言')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableHero', array('1' => '开启', '0' => '关闭'), '1', _t('首页图片位'), _t('在首页一言语录上方显示一张大图')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('heroImage', null, '', _t('图片位图片'), _t('填写一张自定义图片的URL，留空则只显示主题强调色渐变')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('heroPoolPostId', null, '', _t('轮播图片来源文章'), _t('填写一篇文章ID，首屏轮播随机使用该文章内的图片（每次刷新打乱）；留空使用上面的图片位图片，仍为空则用各文章封面')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableWeather', array('1' => '开启', '0' => '关闭'), '1', _t('图片位天气'), _t('在图片位上显示实时天气，位置固定为广东省惠州市惠东县')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableHeroRec', array('1' => '开启', '0' => '关闭'), '1', _t('图片位推荐'), _t('在图片位上轮播按浏览量排序的推荐文章')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableSortTabs', array('1' => '开启', '0' => '关闭'), '1', _t('排序切换')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableTOC', array('1' => '开启', '0' => '关闭'), '1', _t('文章目录')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('darkMode', array('auto' => '跟随系统', 'light' => '默认浅色', 'dark' => '默认深色', 'switch' => '用户切换'), 'auto', _t('深色模式'), _t('auto=跟随系统偏好, light=默认浅色, dark=默认深色, switch=允许用户手动切换')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('showSidebarCategories', array('1' => '显示', '0' => '隐藏'), '1', _t('侧边栏分类'), _t('是否在侧边栏显示分类列表')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('showSidebarTags', array('1' => '显示', '0' => '隐藏'), '1', _t('侧边栏标签'), _t('是否在侧边栏显示标签云')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('borderRadius', array('small' => '小 (8px)', 'medium' => '中 (14px)', 'large' => '大 (20px)'), 'medium', _t('圆角大小')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('topbarHeight', array('compact' => '紧凑 (70px)', 'standard' => '标准 (90px)', 'loose' => '宽松 (110px)'), 'standard', _t('顶栏高度')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('postAvatar', null, '', _t('文章页头像'), _t('文章详情页显示的头像URL，留空使用Logo')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enablePostNav', array('1' => '显示', '0' => '隐藏'), '1', _t('上下篇导航'), _t('文章底部的上一篇/下一篇')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialGithub', null, '', _t('GitHub'), _t('填写用户名或完整链接')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialTwitter', null, '', _t('Twitter/X'), _t('填写用户名或完整链接')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialWeibo', null, '', _t('微博'), _t('填写主页链接')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialWechat', null, '', _t('微信'), _t('填写微信号')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialBilibili', null, '', _t('Bilibili'), _t('填写UID或主页链接')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialTelegram', null, '', _t('Telegram'), _t('填写用户名')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialEmail', null, '', _t('邮箱'), _t('填写邮箱地址')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('socialRss', null, '', _t('RSS'), _t('留空使用默认')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('siteStartDate', null, '', _t('建站日期'), _t('格式：2024-01-01，运行时间自动计算')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('faviconUrl', null, '', _t('Favicon'), _t('填写图标URL，留空使用默认')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('ogImage', null, '', _t('默认分享图'), _t('无文章图片时使用的默认缩略图URL')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('orbColor', null, '', _t('光晕颜色'), _t('如 #8B9CF7，留空使用默认')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('orbSize', null, '', _t('光晕大小'), _t('单位px，默认400，建议200-600')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('showLinksCategory', array('1' => '显示', '0' => '隐藏'), '1', _t('友链分类'), _t('是否在友链页面显示分类筛选')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('enableLinkCheck', array('1' => '开启', '0' => '关闭'), '1', _t('友链检测'), _t('是否检测友情链接的在线状态')));

    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Textarea('bgSvgLight', null, '', _t('背景SVG'), _t('粘贴SVG代码或CSS渐变，留空使用默认云朵背景')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('bgImage', null, '', _t('背景图片'), _t('填写背景图片URL，填写后会覆盖SVG背景')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('bgImageDark', null, '', _t('暗色背景图片'), _t('暗色模式下的背景图片URL，留空使用浅色背景图片')));

    /* 评论邮箱通知 comment-mail 模块配置 */
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('cmEnable', array('1' => '开启', '0' => '关闭'), '0', _t('评论邮件通知'), _t('需在 config.inc.php 引入主题 comment-mail/bootstrap.php 后开启')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('cmMail', null, '', _t('通知邮箱'), _t('留空则发送到管理员邮箱，多个用逗号分隔')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('cmSmtpHost', null, '', _t('SMTP服务器'), _t('留空使用服务器本机 mail() 发信，如 smtp.qq.com')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('cmSmtpPort', null, '465', _t('SMTP端口'), _t('SSL 通常为 465，TLS 通常为 587')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Select('cmSmtpSecure', array('ssl' => 'SSL', 'tls' => 'TLS', 'none' => '不加密'), 'ssl', _t('SMTP加密方式')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Text('cmSmtpUser', null, '', _t('SMTP账号'), _t('通常是完整邮箱地址')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Password('cmSmtpPass', null, '', _t('SMTP密码/授权码'), _t('QQ/163 等邮箱请填写授权码')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Textarea('customCSS', null, '', _t('自定义CSS')));
    $form->addInput(new \Typecho\Widget\Helper\Form\Element\Textarea('customJS', null, '', _t('自定义JS')));

    $tabsFile = dirname(__FILE__) . '/admin/config-tabs.html';
    if (file_exists($tabsFile)) {
        $tabs = file_get_contents($tabsFile);
        if (strpos($tabs, 'data-panel="notify"') === false) {
            $tabs = str_replace(
                array(
                '        <button class="robes-tab" data-panel="custom">自定义</button>',
                '        <div class="robes-panel" id="robes-panel-custom"></div>',
                '        custom: ["customCSS", "customJS"]',
                '    var optionLabels = {',
                '    var optionDescs = {',
                '|| fieldName === "enableLinkCheck"',
                '            } else {
                var newInput = document.createElement("input");
                newInput.type = "text";'
                ),
                array(
                '        <button class="robes-tab" data-panel="notify">邮件通知</button>
        <button class="robes-tab" data-panel="custom">自定义</button>',
                '        <div class="robes-panel" id="robes-panel-notify"></div>
        <div class="robes-panel" id="robes-panel-custom"></div>',
                '        notify: ["cmEnable", "cmMail", "cmSmtpHost", "cmSmtpPort", "cmSmtpSecure", "cmSmtpUser", "cmSmtpPass"],
        custom: ["customCSS", "customJS"]',
                '    var optionLabels = {
        cmEnable: "评论邮件通知", cmMail: "通知邮箱", cmSmtpHost: "SMTP服务器", cmSmtpPort: "SMTP端口", cmSmtpSecure: "SMTP加密方式", cmSmtpUser: "SMTP账号", cmSmtpPass: "SMTP密码/授权码",',
                '    var optionDescs = {
        cmEnable: "有新评论时发送邮件提醒", cmMail: "留空则发送到管理员邮箱，多个用逗号分隔", cmSmtpHost: "留空使用服务器本机 mail() 发信，如 smtp.qq.com", cmSmtpPort: "SSL通常465，TLS通常587", cmSmtpSecure: "SMTP连接加密方式", cmSmtpUser: "通常是完整邮箱地址", cmSmtpPass: "QQ/163等邮箱请填写授权码",',
                '|| fieldName === "enableLinkCheck" || fieldName === "cmEnable"',
                '            } else if (fieldName === "cmSmtpPass") {
                var pwInput = document.createElement("input");
                pwInput.type = "password";
                pwInput.className = "robes-input";
                pwInput.value = originalInput.value || "";
                pwInput.addEventListener("input", function() {
                    originalInput.value = this.value;
                });
                contentDiv.appendChild(pwInput);
            } else {
                var newInput = document.createElement("input");
                newInput.type = "text";'
                ),
                $tabs
            );
        }

        /* 轮播图片来源文章：登记到设置页自定义面板（原生字段被隐藏，不在 groups 里就看不到） */
        if (strpos($tabs, 'heroPoolPostId') === false) {
            $tabs = str_replace(
                array(
                '"enableHero", "heroImage", "enableWeather"',
                '        heroImage: "图片位图片",',
                '        heroImage: "填写一张自定义图片的URL，留空则只显示主题强调色渐变",'
                ),
                array(
                '"enableHero", "heroImage", "heroPoolPostId", "enableWeather"',
                '        heroImage: "图片位图片",
        heroPoolPostId: "轮播图片来源文章",',
                '        heroImage: "填写一张自定义图片的URL，留空则只显示主题强调色渐变",
        heroPoolPostId: "填写一篇文章ID，首屏轮播随机使用该文章内的图片，每次刷新打乱；留空使用图片位图片",'
                ),
                $tabs
            );
        }
        echo $tabs;
    }
}


function themeOption($key, $default = '') {
    $val = \Helper::options()->{$key};
    return ($val !== null && $val !== '') ? $val : $default;
}

function pageNavIcon($title) {
    $iconMap = array(
        '关于' => 'fa-user', 'about' => 'fa-user',
        '友链' => 'fa-link', '友情链接' => 'fa-link', 'link' => 'fa-link', 'links' => 'fa-link',
        '留言' => 'fa-envelope', '留言板' => 'fa-envelope', 'guestbook' => 'fa-envelope',
        '相册' => 'fa-images', 'photo' => 'fa-images', 'gallery' => 'fa-images',
        '归档' => 'fa-box-archive', 'archive' => 'fa-box-archive',
        '朋友圈' => 'fa-rss', '动态' => 'fa-rss',
        '标签' => 'fa-tags', 'tag' => 'fa-tags', 'tags' => 'fa-tags',
        '项目' => 'fa-code', 'portfolio' => 'fa-code',
        '日志' => 'fa-book-open', 'log' => 'fa-book-open',
        '音乐' => 'fa-music', 'music' => 'fa-music',
        '说说' => 'fa-comment-dots', 'shuoshuo' => 'fa-comment-dots',
        '书签' => 'fa-bookmark', 'bookmark' => 'fa-bookmark',
        '追剧' => 'fa-film', 'movie' => 'fa-film',
        '建站' => 'fa-hammer', '工具' => 'fa-wrench',
    );
    foreach ($iconMap as $key => $ic) {
        if (mb_stripos($title, $key) !== false) return $ic;
    }
    return 'fa-file-lines';
}

function themeCSSVars() {
    $accent = themeOption('accentColor', '#94c8d8');
    $bg = themeOption('bgColor', '#E0E5EB');
    $blur = themeOption('glassBlur', '20px');
    $opacity = floatval(themeOption('glassOpacity', '0.45'));
    $sidebarW = themeOption('sidebarWidth', '230');
    $accentHover = adjustBrightness($accent, -20);
    $glassBg = hexToRGBA('#ffffff', $opacity);
    $glassBgStrong = hexToRGBA('#ffffff', min(1, $opacity + 0.17));
    $glassBgSolid = hexToRGBA('#ffffff', min(0.96, $opacity + 0.55));

    $radiusMap = array('small' => '8', 'medium' => '14', 'large' => '20');
    $radiusKey = themeOption('borderRadius', 'medium');
    $radius = isset($radiusMap[$radiusKey]) ? $radiusMap[$radiusKey] : '14';

    $heightMap = array('compact' => '70', 'standard' => '90', 'loose' => '110');
    $heightKey = themeOption('topbarHeight', 'standard');
    $topbarH = isset($heightMap[$heightKey]) ? $heightMap[$heightKey] : '90';

    echo "<style>:root{--accent:{$accent};--accent-hover:{$accentHover};--accent-soft:" . hexToRGBA($accent, 0.1) . ";--accent-glow:" . hexToRGBA($accent, 0.25) . ";--bg:{$bg};--glass-blur:{$blur};--glass-bg:{$glassBg};--glass-bg-strong:{$glassBgStrong};--glass-bg-solid:{$glassBgSolid};--sidebar-w:{$sidebarW}px;--radius:{$radius}px;--radius-sm:" . max(6, $radius - 4) . "px;--radius-xs:" . max(4, $radius - 8) . "px;--topbar-h:{$topbarH}px}\n";

    $orbColor = trim(themeOption('orbColor', ''));
    $orbSize = intval(themeOption('orbSize', 0));
    if ($orbColor || $orbSize) {
        $size = $orbSize > 0 ? $orbSize : 400;
        if ($orbColor) {
            echo ".orb-1,.orb-2,.orb-3{background:{$orbColor}!important}\n";
        }
        if ($orbSize) {
            echo ".orb-1,.orb-2,.orb-3{width:{$size}px!important;height:{$size}px!important}\n";
        }
    }

    /* 自定义图片背景：优先于 SVG 背景 */
    $bgSvgLight = trim(themeOption('bgSvgLight', ''));
    $bgImage = trim(themeOption('bgImage', ''));
    $bgImageDark = trim(themeOption('bgImageDark', ''));
    if ($bgImage) {
        echo "html body,html.dark body{background-image:url('" . htmlspecialchars($bgImage, ENT_QUOTES, 'UTF-8') . "');background-position:50%;background-repeat:no-repeat;background-size:cover;}\n";
        if ($bgImageDark) {
            echo "html.dark body{background-image:url('" . htmlspecialchars($bgImageDark, ENT_QUOTES, 'UTF-8') . "')!important}\n";
        }
    } elseif ($bgSvgLight) {
        if (stripos($bgSvgLight, 'gradient') !== false || stripos($bgSvgLight, 'repeating') !== false) {
            echo "html,body{background-image:{$bgSvgLight}!important}\n";
        } else {
            $encoded = 'data:image/svg+xml,' . rawurlencode($bgSvgLight);
            echo "html,body{background-image:url(\"{$encoded}\")!important;background-repeat:repeat!important;background-size:auto!important}\n";
        }
    }

    $customCSS = themeOption('customCSS', '');
    if ($customCSS) echo $customCSS . "\n";
    echo "</style>\n";
}

function adjustBrightness($hex, $steps) {
    $hex = ltrim($hex, '#');
    return sprintf('#%02x%02x%02x',
        max(0, min(255, hexdec(substr($hex, 0, 2)) + $steps)),
        max(0, min(255, hexdec(substr($hex, 2, 2)) + $steps)),
        max(0, min(255, hexdec(substr($hex, 4, 2)) + $steps))
    );
}

function hexToRGBA($hex, $alpha) {
    $hex = ltrim($hex, '#');
    return "rgba(" . hexdec(substr($hex, 0, 2)) . "," . hexdec(substr($hex, 2, 2)) . "," . hexdec(substr($hex, 4, 2)) . ",{$alpha})";
}

function getPostImages($content, $limit = 9) {
    $urls = array();
    if (preg_match_all('/<img[^>]+src=["\']([^"\']+)["\']/', $content, $m)) $urls = array_merge($urls, $m[1]);
    if (preg_match_all('/<img[^>]+data-src=["\']([^"\']+)["\']/', $content, $m)) $urls = array_merge($urls, $m[1]);
    if (preg_match_all('/\[img\]\s*(https?:\/\/[^\s\[\]]+?)\s*\[\/img\]/i', $content, $m)) $urls = array_merge($urls, $m[1]);
    if (preg_match_all('/!\[[^\]]*\]\(([^)]+)\)/', $content, $m)) $urls = array_merge($urls, $m[1]);
    if (preg_match_all('/<a[^>]+href=["\']([^"\']+?\.(?:jpg|jpeg|png|gif|webp|bmp))["\'][^>]*>/i', $content, $m)) $urls = array_merge($urls, $m[1]);
    if (preg_match_all('/https?:\/\/[^\s"\'<>\)]+\.(?:jpg|jpeg|png|gif|webp|bmp)/i', $content, $m)) $urls = array_merge($urls, $m[0]);
    if (preg_match_all('/\/usr\/uploads\/[^\s"\'<>\)]+/i', $content, $m)) $urls = array_merge($urls, $m[0]);
    $urls = array_filter($urls, function($u) {
        return strpos($u, 'data:') !== 0 && !preg_match('/spacer|blank|placeholder|pixel/i', $u);
    });
    $siteUrl = rtrim(\Helper::options()->siteUrl, '/');
    $urls = array_map(function($u) use ($siteUrl) {
        if (strpos($u, $siteUrl) === 0) return substr($u, strlen($siteUrl));
        return $u;
    }, $urls);
    $urls = array_values(array_unique($urls));
    return $limit > 0 ? array_slice($urls, 0, $limit) : $urls;
}
function getExcerpt($content, $length = 200) {
    $text = preg_replace('/\s+/', ' ', strip_tags($content));
    return mb_strlen($text) > $length ? mb_substr($text, 0, $length) . '...' : $text;
}

/**
 * 取远程 JSON（网易云音乐元信息用，失败静默返回 null）
 */
function widgetHttpJson($url) {
    if (!function_exists('curl_init')) return null;
    $ch = curl_init($url);
    curl_setopt_array($ch, array(
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 3,
        CURLOPT_CONNECTTIMEOUT => 2,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_SSL_VERIFYPEER => false,
        CURLOPT_SSL_VERIFYHOST => false,
        CURLOPT_HTTPHEADER     => array('Referer: https://music.163.com/', 'User-Agent: Mozilla/5.0'),
    ));
    $body = curl_exec($ch);
    curl_close($ch);
    if (!$body) return null;
    $data = json_decode($body, true);
    return is_array($data) ? $data : null;
}

/**
 * 网易云音乐元信息（标题/副标题/封面），带 7 天本地缓存
 */
function widgetMusicMeta($id, $type) {
    $id = preg_replace('/[^0-9]/', '', (string) $id);
    if ($id === '') return array();
    if (!in_array($type, array('song', 'playlist', 'album'), true)) $type = 'song';

    $root = defined('__TYPECHO_ROOT_DIR__') ? __TYPECHO_ROOT_DIR__ : dirname(__FILE__) . '/../..';
    $dir = $root . '/usr/uploads/.cache';
    $file = $dir . '/music-' . $type . '-' . $id . '.json';

    if (is_file($file) && time() - filemtime($file) < 604800) {
        $cached = json_decode(file_get_contents($file), true);
        if (is_array($cached) && !empty($cached['title'])) return $cached;
    }

    $meta = array();
    if ($type === 'song') {
        $d = widgetHttpJson('https://music.163.com/api/song/detail/?id=' . $id . '&ids=%5B' . $id . '%5D');
        if (!empty($d['songs'][0])) {
            $s = $d['songs'][0];
            $artists = array();
            if (!empty($s['artists'])) foreach ($s['artists'] as $a) $artists[] = $a['name'];
            $meta = array(
                'title' => $s['name'],
                'sub'   => implode(' / ', $artists) . (!empty($s['album']['name']) ? ' · ' . $s['album']['name'] : ''),
                'cover' => !empty($s['album']['picUrl']) ? str_replace('http://', 'https://', $s['album']['picUrl']) : '',
            );
        }
    } elseif ($type === 'playlist') {
        $d = widgetHttpJson('https://music.163.com/api/playlist/detail?id=' . $id);
        if (!empty($d['result'])) {
            $p = $d['result'];
            $meta = array(
                'title' => $p['name'],
                'sub'   => (!empty($p['creator']['nickname']) ? $p['creator']['nickname'] . ' · ' : '') . (isset($p['trackCount']) ? $p['trackCount'] . ' 首' : '歌单'),
                'cover' => !empty($p['coverImgUrl']) ? str_replace('http://', 'https://', $p['coverImgUrl']) : '',
            );
        }
    } else {
        $d = widgetHttpJson('https://music.163.com/api/album/' . $id);
        if (!empty($d['album'])) {
            $a = $d['album'];
            $meta = array(
                'title' => $a['name'],
                'sub'   => (!empty($a['artist']['name']) ? $a['artist']['name'] . ' · ' : '') . '专辑',
                'cover' => !empty($a['picUrl']) ? str_replace('http://', 'https://', $a['picUrl']) : '',
            );
        }
    }

    if (!empty($meta['title'])) {
        if (!is_dir($dir)) @mkdir($dir, 0755, true);
        @file_put_contents($file, json_encode($meta, JSON_UNESCAPED_UNICODE));
    }
    return $meta;
}

/**
 * [music id="歌曲/歌单/专辑 ID" type="song|playlist|album"]
 */
function widgetMusicCard($id, $type = 'song') {
    $id = preg_replace('/[^0-9]/', '', (string) $id);
    if ($id === '') return '';
    if (!in_array($type, array('song', 'playlist', 'album'), true)) $type = 'song';

    $typeNum = array('song' => 2, 'playlist' => 0, 'album' => 1);
    $typeName = array('song' => '单曲', 'playlist' => '歌单', 'album' => '专辑');
    $meta = widgetMusicMeta($id, $type);

    $title = !empty($meta['title']) ? $meta['title'] : '网易云音乐';
    $sub = !empty($meta['sub']) ? $meta['sub'] : $typeName[$type];
    $cover = !empty($meta['cover']) ? $meta['cover'] : '';

    $html = '<div class="post-music music-' . $type . '" data-player="https://music.163.com/outchain/player?type=' . $typeNum[$type] . '&id=' . $id . '&auto=1&height=86">';
    $html .= '<div class="post-music-main">';
    if ($cover !== '') {
        $html .= '<div class="post-music-cover"><img src="' . htmlspecialchars($cover, ENT_QUOTES, 'UTF-8') . '" alt="" loading="lazy"></div>';
    } else {
        $html .= '<div class="post-music-cover post-music-cover-empty"><i class="fa-solid fa-music"></i></div>';
    }
    $html .= '<div class="post-music-info"><div class="post-music-title">' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</div>';
    $html .= '<div class="post-music-sub"><span class="post-music-tag">' . $typeName[$type] . '</span>' . htmlspecialchars($sub, ENT_QUOTES, 'UTF-8') . '</div></div>';
    $html .= '<button type="button" class="post-music-play" aria-label="播放"><i class="fa-solid fa-play"></i></button>';
    $html .= '</div><div class="post-music-player"></div></div>';
    return $html;
}

/**
 * [post id="文章 ID"] 引用文章卡片
 */
function widgetPostCard($cid) {
    $cid = (int) $cid;
    if ($cid <= 0) return '';

    $db = \Typecho\Db::get();
    $row = null;
    try {
        $row = $db->fetchRow(
            $db->select('cid', 'title', 'slug', 'created', 'text', 'commentsNum')
                ->from('table.contents')
                ->where('cid = ?', $cid)
                ->where('type = ?', 'post')
                ->where('status = ?', 'publish')
                ->limit(1)
        );
    } catch (Exception $e) {
        $row = null;
    }
    if (!$row) return '';

    $url = \Typecho\Router::url('post', array('cid' => $row['cid'], 'slug' => $row['slug']), \Helper::options()->index);

    $plain = preg_replace('/!\[[^\]]*\]\([^)]*\)/', '', $row['text']);
    $plain = preg_replace('/\[[^\]]*\]\([^)]*\)/', '', $plain);
    $excerpt = getExcerpt($plain, 64);

    $cover = '';
    $imgs = getPostImages($row['text'], 1);
    if (!empty($imgs)) $cover = heroThumb($imgs[0], 320);

    $catName = '';
    try {
        $cat = $db->fetchRow(
            $db->select('table.metas.name')
                ->from('table.metas')
                ->join('table.relationships', 'table.relationships.mid = table.metas.mid')
                ->where('table.relationships.cid = ?', $cid)
                ->where('table.metas.type = ?', 'category')
                ->limit(1)
        );
        if (!empty($cat['name'])) $catName = $cat['name'];
    } catch (Exception $e) {
    }

    $meta = date('Y-m-d', $row['created']);
    if ($catName !== '') $meta = $catName . ' · ' . $meta;

    $html = '<a class="post-ref" href="' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '">';
    $html .= '<div class="post-ref-body"><div class="post-ref-meta">' . htmlspecialchars($meta, ENT_QUOTES, 'UTF-8') . '</div>';
    $html .= '<div class="post-ref-title">' . htmlspecialchars($row['title'], ENT_QUOTES, 'UTF-8') . '</div>';
    if ($excerpt !== '') $html .= '<div class="post-ref-ex">' . htmlspecialchars($excerpt, ENT_QUOTES, 'UTF-8') . '</div>';
    $html .= '</div>';
    if ($cover !== '') {
        $html .= '<div class="post-ref-thumb"><img src="' . htmlspecialchars($cover, ENT_QUOTES, 'UTF-8') . '" alt="" loading="lazy"></div>';
    }
    $html .= '</a>';
    return $html;
}

function humanTimeDiff($timestamp) {
    $diff = time() - $timestamp;
    if ($diff < 60) return '刚刚';
    if ($diff < 3600) return floor($diff / 60) . '分钟前';
    if ($diff < 86400) return floor($diff / 3600) . '小时前';
    if ($diff < 2592000) return floor($diff / 86400) . '天前';
    return date('Y-m-d', $timestamp);
}

function getPostViews($cid) {
    static $cache = array();
    if (isset($cache[$cid])) return $cache[$cid];
    $db = \Typecho\Db::get();
    $row = $db->fetchRow($db->select('str_value')->from('table.fields')->where('cid = ?', $cid)->where('name = ?', 'views'));
    $cache[$cid] = $row ? intval($row['str_value']) : 0;
    return $cache[$cid];
}

function incrementPostViews($cid) {
    $cookieKey = 'robes_views_' . $cid;
    if (isset($_COOKIE[$cookieKey])) return;
    $db = \Typecho\Db::get();
    $row = $db->fetchRow($db->select('str_value')->from('table.fields')->where('cid = ?', $cid)->where('name = ?', 'views'));
    $views = $row ? intval($row['str_value']) : 0;
    if ($row) {
        $db->query($db->update('table.fields')->rows(array('str_value' => $views + 1))->where('cid = ?', $cid)->where('name = ?', 'views'));
    } else {
        $db->query($db->insert('table.fields')->rows(array('cid' => $cid, 'name' => 'views', 'type' => 'str', 'str_value' => 1)));
    }
    setcookie($cookieKey, '1', time() + 300, '/');
}

function getBatchViews($cids) {
    if (empty($cids)) return array();
    $db = \Typecho\Db::get();
    $rows = $db->fetchAll(
        $db->select('cid', 'str_value')->from('table.fields')
            ->where('name = ?', 'views')
            ->where('cid IN ?', $cids)
    );
    $result = array();
    foreach ($rows as $row) $result[intval($row['cid'])] = intval($row['str_value']);
    foreach ($cids as $cid) if (!isset($result[$cid])) $result[$cid] = 0;
    return $result;
}
function themeSEO() {
    $options = \Helper::options();
    $request = \Typecho\Request::getInstance();
    $isPost = $request->is('post');
    $isPage = $request->is('page');

    $title = htmlspecialchars($options->title);
    $siteUrl = rtrim($options->siteUrl, '/');
    $description = htmlspecialchars($options->description ?: $title);
    $defaultImage = themeOption('ogImage', '');

    if ($isPost || $isPage) {
        $db = \Typecho\Db::get();
        $cid = $request->get('cid');
        if ($cid) {
            $row = $db->fetchRow($db->select('title', 'text', 'created', 'modified')->from('table.contents')->where('cid = ?', intval($cid)));
            if ($row) {
                $title = htmlspecialchars($row['title']) . ' - ' . $title;
                $desc = getExcerpt($row['text'], 160);
                $description = htmlspecialchars($desc);
                $images = getPostImages($row['text'], 1);
                $image = !empty($images) ? $images[0] : $defaultImage;
                $url = $siteUrl . $request->getRequestUrl();
                $published = date('c', $row['created']);
                $modified = date('c', $row['modified'] ?: $row['created']);

                echo '<meta property="og:type" content="article">' . "\n";
                echo '<meta property="og:title" content="' . $title . '">' . "\n";
                echo '<meta property="og:description" content="' . $description . '">' . "\n";
                echo '<meta property="og:url" content="' . $url . '">' . "\n";
                if ($image) echo '<meta property="og:image" content="' . htmlspecialchars($image) . '">' . "\n";
                echo '<meta property="article:published_time" content="' . $published . '">' . "\n";
                echo '<meta property="article:modified_time" content="' . $modified . '">' . "\n";
                echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
                echo '<meta name="twitter:title" content="' . $title . '">' . "\n";
                echo '<meta name="twitter:description" content="' . $description . '">' . "\n";
                if ($image) echo '<meta name="twitter:image" content="' . htmlspecialchars($image) . '">' . "\n";
                return;
            }
        }
    }

    echo '<meta property="og:type" content="website">' . "\n";
    echo '<meta property="og:title" content="' . $title . '">' . "\n";
    echo '<meta property="og:description" content="' . $description . '">' . "\n";
    echo '<meta property="og:url" content="' . $siteUrl . '/">' . "\n";
    if ($defaultImage) echo '<meta property="og:image" content="' . htmlspecialchars($defaultImage) . '">' . "\n";
    echo '<meta name="twitter:card" content="summary">' . "\n";
    echo '<meta name="twitter:title" content="' . $title . '">' . "\n";
    echo '<meta name="twitter:description" content="' . $description . '">' . "\n";
    if ($defaultImage) echo '<meta name="twitter:image" content="' . htmlspecialchars($defaultImage) . '">' . "\n";
}

function themeJSONLD() {
    $options = \Helper::options();
    $request = \Typecho\Request::getInstance();
    $siteUrl = rtrim($options->siteUrl, '/');
    $isPost = $request->is('post');

    if ($isPost) {
        $db = \Typecho\Db::get();
        $cid = $request->get('cid');
        if (!$cid) return;
        $row = $db->fetchRow($db->select('title', 'text', 'created', 'modified', 'author')->from('table.contents')->where('cid = ?', intval($cid)));
        if (!$row) return;
        $author = $db->fetchRow($db->select('screenName')->from('table.users')->where('uid = ?', intval($row['author'])));
        $images = getPostImages($row['text'], 1);
        $image = !empty($images) ? $images[0] : '';

        $ld = array(
            '@context' => 'https://schema.org',
            '@type' => 'Article',
            'headline' => $row['title'],
            'description' => getExcerpt($row['text'], 160),
            'datePublished' => date('c', $row['created']),
            'dateModified' => date('c', $row['modified'] ?: $row['created']),
            'mainEntityOfPage' => array('@type' => 'WebPage', '@id' => $siteUrl . $request->getRequestUrl()),
            'author' => array('@type' => 'Person', 'name' => $author ? $author['screenName'] : $options->title),
            'publisher' => array('@type' => 'Organization', 'name' => $options->title),
        );
        if ($image) $ld['image'] = $image;

        echo '<script type="application/ld+json">' . json_encode($ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>' . "\n";
    } else {
        $ld = array(
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            'name' => $options->title,
            'url' => $siteUrl . '/',
            'description' => $options->description ?: $options->title,
        );
        echo '<script type="application/ld+json">' . json_encode($ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>' . "\n";
    }
}



function getWordCount($content) {
    $text = strip_tags($content);
    $text = preg_replace('/\s+/', '', $text);
    return mb_strlen($text);
}

function getLastModified($cid) {
    $row = \Typecho\Db::get()->fetchRow(\Typecho\Db::get()->select('modified', 'created')->from('table.contents')->where('cid = ?', intval($cid)));
    if (!$row) return 0;
    return ($row['modified'] && $row['modified'] > $row['created']) ? $row['modified'] : $row['created'];
}

function getAdjacentPost($cid, $direction) {
    $db = \Typecho\Db::get();
    if ($direction === 'prev') {
        $row = $db->fetchRow($db->select('cid', 'slug', 'title')->from('table.contents')->where('type = ?', 'post')->where('status = ?', 'publish')->where('cid < ?', intval($cid))->order('cid', \Typecho\Db::SORT_DESC)->limit(1));
    } else {
        $row = $db->fetchRow($db->select('cid', 'slug', 'title')->from('table.contents')->where('type = ?', 'post')->where('status = ?', 'publish')->where('cid > ?', intval($cid))->order('cid', \Typecho\Db::SORT_ASC)->limit(1));
    }
    return $row;
}

/**
 * 图片统一走缩略图：本地 usr/uploads 下的图片转成 img.php 预览地址
 * 已经是 img.php 地址、外链或文件不存在时原样返回
 */
function heroThumb($url, $w = 1000) {
    $url = trim((string) $url);
    if ($url === '') return $url;
    if (strpos($url, '/img.php?') !== false) {
        /* 缓存池里可能存着旧版本号，渲染时统一升级，避免继续命中旧的大图缓存 */
        return preg_replace('/&v=\d+/', '&v=4', $url);
    }

    $path = (string) parse_url($url, PHP_URL_PATH);
    if (strpos($path, '/usr/uploads/') !== 0) return $url;

    $root = defined('__TYPECHO_ROOT_DIR__') ? __TYPECHO_ROOT_DIR__ : dirname(__FILE__) . '/../..';
    if (!is_file($root . $path)) return $url;

    $themeUrl = '';
    if (class_exists('\\Widget\\Options')) {
        $themeUrl = rtrim(\Widget\Options::alloc()->themeUrl, '/');
    }
    if ($themeUrl === '') return $url;

    return $themeUrl . '/img.php?s=' . rawurlencode(ltrim($path, '/')) . '&w=' . (int) $w . '&v=4';
}

function getHeroImagePool($cid) {
    $cid = (int) $cid;
    if ($cid <= 0) return array();

    $db = \Typecho\Db::get();
    $row = null;
    try {
        $row = $db->fetchRow(
            $db->select('text', 'modified')->from('table.contents')
                ->where('cid = ?', $cid)
                ->where('status = ?', 'publish')
        );
    } catch (Exception $e) {
    }
    if (!$row) return array();

    /* 按文章最后修改时间缓存，后台保存后下一次访问即刷新 */
    $stamp = (int) $row['modified'];
    $cacheFile = sys_get_temp_dir() . '/robes-hero-pool-v3-' . $cid . '.json';
    if (is_file($cacheFile)) {
        $data = json_decode((string) file_get_contents($cacheFile), true);
        if (is_array($data) && isset($data['stamp'], $data['images']) && (int) $data['stamp'] === $stamp) {
            return (array) $data['images'];
        }
    }

    $root = defined('__TYPECHO_ROOT_DIR__') ? __TYPECHO_ROOT_DIR__ : dirname(__FILE__) . '/../..';
    $themeUrl = '';
    if (class_exists('\\Widget\\Options')) {
        $themeUrl = rtrim(\Widget\Options::alloc()->themeUrl, '/');
    }

    /* 只取本地 usr/uploads 下真实存在的图片，保证能走 img.php 生成预览图 */
    $paths = array();
    foreach (getPostImages((string) $row['text'], 0) as $u) {
        $u = strtok($u, '#');
        $path = (string) parse_url($u, PHP_URL_PATH);
        if (strpos($path, '/usr/uploads/') !== 0) continue;
        if (!preg_match('/\.(jpe?g|png|gif|webp|bmp|avif)$/i', $path)) continue;
        if (!is_file($root . $path)) continue;
        $paths[$path] = 1;
    }

    $out = array();
    foreach (array_keys($paths) as $path) {
        $out[] = $themeUrl !== ''
            ? $themeUrl . '/img.php?s=' . rawurlencode(ltrim($path, '/')) . '&w=1000&v=4'
            : $path;
    }

    @file_put_contents($cacheFile, json_encode(array('stamp' => $stamp, 'images' => $out)));
    return $out;
}

function getHeroRandomPosts() {
    $db = \Typecho\Db::get();
    try {
        $rows = $db->fetchAll(
            $db->select('table.contents.cid', 'table.contents.title', 'table.contents.slug', 'table.contents.created', 'table.contents.text', 'table.users.screenName')
                ->from('table.contents')
                ->join('table.users', 'table.contents.authorId = table.users.uid', 'LEFT')
                ->where('table.contents.type = ?', 'post')
                ->where('table.contents.status = ?', 'publish')
        );
    } catch (Exception $e) {
        $rows = array();
    }
    shuffle($rows);
    /* 首屏轮播控制在 8 篇以内，圆点与背景图数量适中 */
    $rows = array_slice($rows, 0, 8);

    $cats = array();
    if (!empty($rows)) {
        try {
            $rel = $db->fetchAll(
                $db->select('table.relationships.cid', 'table.metas.name')
                    ->from('table.relationships')
                    ->join('table.metas', 'table.relationships.mid = table.metas.mid')
                    ->where('table.metas.type = ?', 'category')
            );
            foreach ($rel as $x) {
                $rcid = intval($x['cid']);
                if (!isset($cats[$rcid])) $cats[$rcid] = $x['name'];
            }
        } catch (Exception $e) {
        }
    }

    $out = array();
    $heroThemeUrl = '';
    if (!empty($rows) && class_exists('\\Widget\\Options')) {
        $heroThemeUrl = rtrim(\Widget\Options::alloc()->themeUrl, '/');
    }
    foreach ($rows as $r) {
        $cid = intval($r['cid']);
        $plain = preg_replace('/\s+/u', '', strip_tags($r['text']));
        $chars = function_exists('mb_strlen') ? mb_strlen($plain, 'UTF-8') : strlen($plain);
        $imgs = getPostImages((string) $r['text'], 5);
        /* 只取真实图片：跳过视频/附件，跳过本地已不存在的文件 */
        $cover = '';
        foreach ($imgs as $u) {
            $u = strtok($u, '#');
            $pathOnly = (string) parse_url($u, PHP_URL_PATH);
            if (!preg_match('/\.(jpe?g|png|gif|webp|bmp|avif)$/i', $pathOnly)) continue;
            if (strpos($u, '/usr/uploads/') === 0 && !is_file(__TYPECHO_ROOT_DIR__ . $pathOnly)) continue;
            $cover = $u;
            break;
        }
        /* 本地封面走 img.php 生成预览图，避免首屏直接拉几 MB 原图 */
        if ($cover !== '' && $heroThemeUrl !== '' && strpos($cover, '/usr/uploads/') === 0) {
            $cover = $heroThemeUrl . '/img.php?s=' . rawurlencode(ltrim($cover, '/')) . '&w=1000&v=4';
        }
        $out[] = array(
            'cid'    => $cid,
            'cover'  => $cover,
            'title'  => $r['title'],
            'author' => isset($r['screenName']) && $r['screenName'] !== '' ? $r['screenName'] : '',
            'date'   => date('Y-m-d', intval($r['created'])),
            'cat'    => isset($cats[$cid]) ? $cats[$cid] : '',
            'read'   => max(1, (int) ceil($chars / 350)),
            'url'    => \Typecho\Router::url('post', array('cid' => $cid, 'slug' => $r['slug']), \Helper::options()->index),
        );
    }
    return $out;
}

function getRandomPosts($limit = 4) {
    $db = \Typecho\Db::get();
    return $db->fetchAll(
        $db->select('cid', 'title', 'slug', 'text', 'created')
            ->from('table.contents')
            ->where('type = ?', 'post')
            ->where('status = ?', 'publish')
            ->order('RAND()')
            ->limit($limit)
    );
}



function themeInit($form) {
    $request = \Typecho\Request::getInstance();
    if ($request->isPost() && $request->get('likeup') && $request->get('action')) {
        likeup($request->get('likeup'), $request->get('action'));
    }
    if ($request->isPost() && $request->get('cmtup') && $request->get('action')) {
        cmtlikeup($request->get('cmtup'), $request->get('action'));
    }
    \Typecho\Plugin::factory('Widget_Abstract_Contents')->contentEx = array('themePhotoFilter', 'parsePhotos');
    if (class_exists('\\Typecho\\Widget\\Base\\Contents')) {
        \Typecho\Plugin::factory('Typecho_Widget_Base_Contents')->contentEx = array('themePhotoFilter', 'parsePhotos');
    }
}

class themePhotoFilter {
    public static function parsePhotos($content, $widget, $last) {
        return self::processShortcodes($content);
    }

    public static function processShortcodes($content) {
        if (strpos($content, '[') !== false) {
            $content = preg_replace_callback('/\[photos\](.*?)\[\/photos\]/si', function($m) {
            $inner = strip_tags(trim($m[1]), '<img>');
            $urls = array();
            if (preg_match_all('/<img[^>]+src=["\']([^"\']+)["\']/', $inner, $im)) $urls = $im[1];
            if (empty($urls)) { preg_match_all('/https?:\/\/[^\s"\'<>]+\.(?:jpg|jpeg|png|gif|webp|svg|bmp)/i', $inner, $um); $urls = $um[0]; }
            if (empty($urls)) return $m[0];
            $h = '<div class="photo-grid g' . min(count($urls), 9) . '">';
            foreach ($urls as $u) $h .= '<div class="photo-item"><img src="' . htmlspecialchars($u) . '" alt="" loading="lazy"></div>';
            return $h . '</div>';
        }, $content);

        $content = preg_replace_callback('/\[photo\](.*?)\[\/photo\]/si', function($m) {
            $inner = trim($m[1]);
            if (empty($inner)) return '';
            if (preg_match('/<img[^>]+src=["\']([^"\']+)["\']/', $inner, $im)) return '<div class="photo-single"><img src="' . htmlspecialchars($im[1]) . '" alt="" loading="lazy"></div>';
            if (preg_match('/^https?:\/\/[^\s]+$/i', $inner)) return '<div class="photo-single"><img src="' . htmlspecialchars($inner) . '" alt="" loading="lazy"></div>';
            return '<div class="photo-single">' . $inner . '</div>';
        }, $content);

        $content = self::parseBlocks($content);
        }

        return self::rewriteImages(self::groupConsecutiveImages($content));
    }

    /**
     * 提示框 / 折叠 / 按钮 三种短代码
     * 语法：[tip]…[/tip]、[collapse title="标题"]…[/collapse]、[btn href="链接"]文字[/btn]
     */
    public static function parseBlocks($content) {
        /* Markdown 会把短代码首尾包进 <p>，块级元素不能待在段落里，先拆掉外层 */
        $content = preg_replace('~<p>\s*(\[/?(?:tip|collapse|btn)\b[^\]]*\])~i', '$1', $content);
        $content = preg_replace('~(\[/?(?:tip|collapse|btn)\b[^\]]*\])\s*</p>~i', '$1', $content);
        $content = preg_replace('~<p>\s*(\[(?:music|post)\b[^\]]*\])~i', '$1', $content);
        $content = preg_replace('~(\[(?:music|post)\b[^\]]*\])\s*</p>~i', '$1', $content);

        /* 网易云音乐卡片： [music id="歌曲ID" type="song|playlist|album"] */
        $content = preg_replace_callback('/\[music\s+id=["\'“”‘’]?([0-9]+)["\'“”‘’]?(?:\s+type=["\'“”‘’]?(song|playlist|album)["\'“”‘’]?)?[^\]]*\]/i', function($m) {
            return widgetMusicCard($m[1], isset($m[2]) && $m[2] !== '' ? strtolower($m[2]) : 'song');
        }, $content);

        /* 引用文章卡片： [post id="文章ID"] */
        $content = preg_replace_callback('/\[post\s+id=["\'“”‘’]?([0-9]+)["\'“”‘’]?[^\]]*\]/i', function($m) {
            return widgetPostCard($m[1]);
        }, $content);

        $content = preg_replace_callback('/\[collapse(?:\s+title=["\'“”‘’]([^"\'“”‘’]*)["\'“”‘’])?\s*\](.*?)\[\/collapse\]/si', function($m) {
            $title = isset($m[1]) && trim($m[1]) !== '' ? trim($m[1]) : '点击展开';
            return '<details class="post-collapse"><summary class="post-collapse-head">'
                . '<span class="post-collapse-title">' . htmlspecialchars($title, ENT_QUOTES, 'UTF-8') . '</span>'
                . '<span class="post-collapse-arrow"></span>'
                . '</summary><div class="post-collapse-body">' . trim($m[2]) . '</div></details>';
        }, $content);

        $content = preg_replace_callback('/\[tip\](.*?)\[\/tip\]/si', function($m) {
            return '<div class="post-tip"><i class="fa-solid fa-circle-info post-tip-icon"></i>'
                . '<div class="post-tip-body">' . trim($m[1]) . '</div></div>';
        }, $content);

        $content = preg_replace_callback('/\[btn\s+(?:href|url)=["\'“”‘’]([^"\'“”‘’]*)["\'“”‘’](?:\s+(blank))?\s*\](.*?)\[\/btn\]/si', function($m) {
            $url = trim($m[1]);
            $text = preg_replace('~^<p>(.*)</p>$~s', '$1', trim($m[3]));
            if ($text === '') $text = $url;
            $blank = !empty($m[2]) ? ' target="_blank" rel="noopener noreferrer"' : '';
            return '<a class="post-btn" href="' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '"' . $blank . '>' . $text . '</a>';
        }, $content);

        return $content;
    }

    public static function groupConsecutiveImages($content) {
        $pattern = '/(?:\s*<p>\s*<img[^>]+>\s*<\/p>\s*|\s*<img[^>]+>\s*){2,}/si';
        return preg_replace_callback($pattern, function($m) {
            $block = $m[0];
            $urls = array();
            if (preg_match_all('/<img[^>]+src=["\']([^"\']+)["\']/', $block, $im)) $urls = $im[1];
            if (count($urls) < 2) return $block;
            $urls = array_values(array_unique($urls));
            $count = min(count($urls), 9);
            $h = '<div class="photo-grid g' . $count . '">';
            foreach (array_slice($urls, 0, 9) as $u) {
                $h .= '<div class="photo-item"><img src="' . htmlspecialchars($u) . '" alt="" loading="lazy"></div>';
            }
            return $h . '</div>';
        }, $content);
    }

    /**
     * 把文章内的本地图片换成体积更小的预览图
     * 原图地址写入 data-original（灯箱用），小图写入 data-thumb（灯箱缩略条用）
     */
    public static function rewriteImages($content)
    {
        if (strpos($content, '<img') === false) {
            return $content;
        }

        static $base = null, $site = null;
        if ($base === null) {
            $opts     = class_exists('\\Widget\\Options') ? \Widget\Options::alloc() : null;
            $themeUrl = $opts ? $opts->themeUrl : '/usr/themes/robes/';
            $site     = $opts ? rtrim($opts->siteUrl, '/') : '';
            $base     = rtrim($themeUrl, '/') . '/img.php';
        }

        return preg_replace_callback('/<img\b[^>]*>/i', function ($m) use ($base, $site) {
            $tag = $m[0];
            if (stripos($tag, 'data-original=') !== false) {
                return $tag;
            }
            if (!preg_match('/\bsrc\s*=\s*(["\'])([^"\']+)\1/i', $tag, $sm)) {
                return $tag;
            }

            $src  = html_entity_decode($sm[2], ENT_QUOTES, 'UTF-8');
            $path = $src;

            if ($site !== '' && strpos($path, $site . '/') === 0) {
                $path = substr($path, strlen($site));
            } elseif (preg_match('#^https?://#i', $path) || strpos($path, '//') === 0) {
                return $tag; // 外站图片保持原样
            }

            $path = strtok($path, '?');
            if (strpos($path, '/usr/uploads/') !== 0) {
                return $tag;
            }
            $rel = ltrim($path, '/');

            /* 占位尺寸：优先用 src 里的 #vwid/#vhei，其次读取本地图片真实宽高，
               让懒加载占位在图片到达前就有正确比例，避免高度塌陷后跳动 */
            $dims = null;
            if (preg_match('/[#&]vwid=(\d+)[&]?vhei=(\d+)/i', $src, $dm)) {
                $dims = array((int) $dm[1], (int) $dm[2]);
            } else {
                $file = __TYPECHO_ROOT_DIR__ . '/' . ltrim(strtok($path, '#'), '/');
                if (is_file($file)) {
                    $info = @getimagesize($file);
                    if ($info && $info[0] > 0 && $info[1] > 0) {
                        $dims = array((int) $info[0], (int) $info[1]);
                    }
                }
            }

            $thumb = $base . '?s=' . rawurlencode($rel) . '&w=1000&v=4';
            $small = $base . '?s=' . rawurlencode($rel) . '&w=320&v=4';

            $new = preg_replace(
                '/\bsrc\s*=\s*(["\'])[^"\']*\1/i',
                'src="' . htmlspecialchars($thumb, ENT_QUOTES, 'UTF-8') . '"',
                $tag,
                1
            );
            $new = preg_replace(
                '/<img\b/i',
                '<img data-original="' . htmlspecialchars($src, ENT_QUOTES, 'UTF-8')
                    . '" data-thumb="' . htmlspecialchars($small, ENT_QUOTES, 'UTF-8') . '"',
                $new,
                1
            );

            if ($dims && !preg_match('/\bwidth\s*=/i', $new)) {
                $new = preg_replace(
                    '/\s*(\/?)>$/',
                    ' width="' . $dims[0] . '" height="' . $dims[1] . '"${1}>',
                    $new
                );
            }

            return $new;
        }, $content);
    }
}

function likeup($cid, $action) {
    $cid = intval($cid);
    if ($cid <= 0) return;
    $db = \Typecho\Db::get();
    $prefix = $db->getPrefix();
    try {
        $row = $db->fetchRow($db->select('likes')->from('table.contents')->where('cid = ?', $cid));
    } catch (Exception $e) {
        $db->query('ALTER TABLE `' . $prefix . 'contents` ADD `likes` INT(10) DEFAULT 0');
        $row = array('likes' => 0);
    }
    $likes = isset($row['likes']) ? intval($row['likes']) : 0;
    if ($action === 'do') {
        $likes++;
        $db->query($db->update('table.contents')->rows(array('likes' => $likes))->where('cid = ?', $cid));
        setcookie('like_' . $cid, '1', time() + 31536000, '/');
    }
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(array('likes' => $likes));
    exit;
}

/**
 * 评论点赞：同一浏览器按 cookie 去重
 */
function cmtlikeup($coid, $action) {
    $coid = intval($coid);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    if ($coid <= 0) {
        echo json_encode(array('ok' => false, 'likes' => 0, 'message' => 'bad coid'));
        exit;
    }
    $db = \Typecho\Db::get();
    try {
        $row = $db->fetchRow($db->select('coid', 'likes', 'status')->from('table.comments')->where('coid = ?', $coid)->limit(1));
    } catch (\Exception $e) {
        try {
            $db->query('ALTER TABLE ' . $db->getPrefix() . 'comments ADD COLUMN likes INT(11) DEFAULT 0');
            $row = $db->fetchRow($db->select('coid', 'likes', 'status')->from('table.comments')->where('coid = ?', $coid)->limit(1));
        } catch (\Exception $e2) {
            echo json_encode(array('ok' => false, 'likes' => 0, 'message' => '点赞字段初始化失败，请手动为评论表添加 likes 字段'));
            exit;
        }
    }
    if (!$row || $row['status'] !== 'approved') {
        echo json_encode(array('ok' => false, 'likes' => 0, 'message' => '评论不存在'));
        exit;
    }
    $likes = intval($row['likes']);
    $key = 'cmt_like_' . $coid;
    $liked = !empty($_COOKIE[$key]);

    if ($action === 'do' && !$liked) {
        $likes++;
        $db->query($db->update('table.comments')->rows(array('likes' => $likes))->where('coid = ?', $coid));
        setcookie($key, '1', time() + 31536000, '/');
        $liked = true;
    } elseif ($action === 'undo' && $liked) {
        if ($likes > 0) {
            $likes--;
            $db->query($db->update('table.comments')->rows(array('likes' => $likes))->where('coid = ?', $coid));
        }
        setcookie($key, '', time() - 3600, '/');
        $liked = false;
    }

    echo json_encode(array('ok' => true, 'likes' => $likes, 'liked' => $liked));
    exit;
}

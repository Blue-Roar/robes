<?php
/**
 * Robes 评论邮箱通知
 * 新评论提交完成后发送 HTML 邮件提醒博主。
 * 支持：SMTP 发信（内置 PHPMailer 6，同 CommentNotifier 插件方案），未配置 SMTP 时回退到服务器本机 mail() 发信。
 * 配置入口：后台 外观 -> 设置外观（主题设置中的“评论邮件通知”一项）。
 */
if (!defined('__TYPECHO_ROOT_DIR__')) {
    exit;
}

class RobesCommentMail
{
    /** 同一请求内只发一次 */
    private static $sent = false;

    /** 节流时间戳文件（放在站点目录之外，避免被公网下载） */
    private static function throttleFile()
    {
        return '/tmp/robes-comment-mail.sent';
    }

    /** options 表缓存 */
    private static $optCache = null;

    /** 从 options 表读取设置项（不依赖 Helper 类，CLI/Web 均可用），未保存时返回默认值 */
    private static function option($key, $default = '')
    {
        if (self::$optCache === null) {
            self::$optCache = array();
            try {
                $db = \Typecho\Db::get();
                $rows = $db->fetchAll($db->select('name', 'value')->from('table.options'));
                foreach ($rows as $row) {
                    /** 主题设置保存在 theme-robes 行（后台“设置外观”），解码后并入缓存 */
                    if ($row['name'] === 'theme:robes' || $row['name'] === 'theme-robes') {
                        $cfg = json_decode($row['value'], true);
                        if (!is_array($cfg)) {
                            $cfg = @unserialize($row['value']);
                        }
                        if (is_array($cfg)) {
                            foreach ($cfg as $k => $v) {
                                if (is_string($v)) {
                                    self::$optCache[$k] = $v;
                                }
                            }
                        }
                        continue;
                    }
                    self::$optCache[$row['name']] = $row['value'];
                }
            } catch (\Exception $e) {
            }
        }
        $val = isset(self::$optCache[$key]) ? self::$optCache[$key] : null;
        return ($val !== null && $val !== '') ? $val : $default;
    }

    /** 注册评论完成钩子（必须在评论提交请求到达前执行，由 bootstrap.php 调用） */
    public static function register()
    {
        \Typecho\Plugin::factory('Widget\Feedback')->finishComment = array(__CLASS__, 'onFinish');
    }

    /**
     * 评论完成回调
     * @param object $widget Widget\Feedback 实例（评论数据已 push 进 row）
     */
    public static function onFinish($widget)
    {
        /* 私密评论标记与邮件提醒共用同一个 finishComment 钩子，先处理私密标记 */
        if (class_exists('RobesPrivateComments')) {
            RobesPrivateComments::onFinish($widget);
        }

        if (self::$sent) {
            return;
        }
        try {
            if (self::option('cmEnable', '1') !== '1') {
                return;
            }

            $data = self::buildData($widget);
            if (!$data) {
                return;
            }

            /** 节流：10 秒内最多发一封，防止评论灌水刷爆邮箱 */
            $flag = self::throttleFile();
            $last = is_file($flag) ? intval(file_get_contents($flag)) : 0;
            if (time() - $last < 10) {
                self::log('SKIP 节流中（10秒内已有提醒）');
                return;
            }

            $recipients = self::recipients();
            if (empty($recipients)) {
                self::log('SKIP 未找到收件人邮箱');
                return;
            }

            /** 博主自己评论自己时不提醒 */
            $recipients = array_values(array_filter($recipients, function ($m) use ($data) {
                return strcasecmp($m, $data['authorMail']) !== 0;
            }));
            if (empty($recipients)) {
                return;
            }

            self::$sent = true;
            file_put_contents($flag, strval(time()));

            $subject = self::option('title', 'robes.xin') . ' 有新评论：' . $data['excerpt'];
            $html = self::render($data);

            foreach ($recipients as $to) {
                list($ok, $msg) = self::send($to, $subject, $html);
                self::log(($ok ? 'OK  ' : 'FAIL') . ' -> ' . $to . ' | ' . $msg);
            }
        } catch (\Exception $e) {
            self::log('ERROR ' . $e->getMessage());
        } catch (\Throwable $e) {
            self::log('ERROR ' . $e->getMessage());
        }
    }

    /** 收件人列表：主题设置优先，留空用管理员邮箱 */
    private static function recipients()
    {
        $list = preg_split('/[,，;；\s]+/', strval(self::option('cmMail', '')), -1, PREG_SPLIT_NO_EMPTY);
        $list = array_filter($list, function ($m) {
            return filter_var($m, FILTER_VALIDATE_EMAIL);
        });
        if (!empty($list)) {
            return array_values($list);
        }

        try {
            $db = \Typecho\Db::get();
            $row = $db->fetchRow(
                $db->select('mail')->from('table.users')
                    ->where('group = ?', 'administrator')
                    ->order('uid', \Typecho\Db::SORT_ASC)
                    ->limit(1)
            );
            if ($row && filter_var($row['mail'], FILTER_VALIDATE_EMAIL)) {
                return array($row['mail']);
            }
        } catch (\Exception $e) {
        }
        return array();
    }

    /** 从评论组件中整理邮件数据 */
    private static function buildData($widget)
    {
        $cid = intval($widget->cid);
        if ($cid <= 0 || !$widget->text) {
            return null;
        }

        $title = '';
        $link = '';
        try {
            $db = \Typecho\Db::get();
            $row = $db->fetchRow($db->select('title', 'slug')->from('table.contents')->where('cid = ?', $cid));
            if ($row) {
                $title = $row['title'];
                $link = \Typecho\Router::url('post', array('cid' => $cid, 'slug' => $row['slug']), self::option('index', self::option('siteUrl')));
            }
        } catch (\Exception $e) {
        }
        if ($link === '') {
            $link = strval($widget->permalink);
        }

        $plain = trim(preg_replace('/\s+/u', ' ', strip_tags(strval($widget->text))));

        $parent = array();
        if ($widget->parent) {
            try {
                $db = \Typecho\Db::get();
                $p = $db->fetchRow($db->select('author', 'text')->from('table.comments')->where('coid = ?', intval($widget->parent)));
                if ($p) {
                    $parent = array(
                        'author' => $p['author'],
                        'text' => mb_substr(trim(preg_replace('/\s+/u', ' ', strip_tags($p['text']))), 0, 100),
                    );
                }
            } catch (\Exception $e) {
            }
        }

        return array(
            'title'      => $title,
            'link'       => $link,
            'author'     => strval($widget->author),
            'authorMail' => strval($widget->mail),
            'authorUrl'  => strval($widget->url),
            'ip'         => strval($widget->ip),
            'text'       => strval($widget->text),
            'excerpt'    => mb_substr($plain, 0, 40),
            'created'    => date('Y-m-d H:i:s', intval($widget->created)),
            'status'     => strval($widget->status) === 'approved' ? '已通过' : '待审核',
            'parent'     => $parent,
            'adminUrl'   => rtrim(strval(self::option('siteUrl')), '/') . rtrim(__TYPECHO_ADMIN_DIR__, '/') . '/comments.php',
        );
    }

    /** HTML 邮件模板 */
    private static function render($d)
    {
        $site = htmlspecialchars(strval(self::option('title', 'robes.xin')));
        $accent = htmlspecialchars(strval(self::option('accentColor', '#94c8d8')));
        $esc = 'htmlspecialchars';

        $parentHtml = '';
        if (!empty($d['parent'])) {
            $parentHtml =
                '<div style="margin:14px 0 0;padding:10px 14px;background:#f5f7f9;border-left:3px solid #c9d1d9;border-radius:4px;color:#66707a;font-size:13px;line-height:1.6;">'
                . '<b>' . call_user_func($esc, $d['parent']['author']) . '</b> 说：<br>'
                . call_user_func($esc, $d['parent']['text']) . '…'
                . '</div>';
        }

        return '<!DOCTYPE html><html><head><meta charset="UTF-8"></head>'
            . '<body style="margin:0;padding:24px;background:#eef1f4;font-family:-apple-system,BlinkMacSystemFont,\'PingFang SC\',\'Microsoft YaHei\',Arial,sans-serif;">'
            . '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e3e8ee;">'
            . '<div style="background:' . $accent . ';padding:18px 24px;">'
            . '<div style="color:#ffffff;font-size:16px;font-weight:600;">' . $site . ' · 新评论提醒</div></div>'
            . '<div style="padding:22px 24px;">'
            . '<div style="font-size:14px;color:#333;line-height:1.7;">文章《<a href="' . call_user_func($esc, $d['link']) . '" style="color:' . $accent . ';text-decoration:none;">' . call_user_func($esc, $d['title']) . '</a>》收到新评论：</div>'
            . '<div style="margin-top:14px;padding:14px 16px;background:#f7f9fb;border-radius:8px;font-size:14px;color:#333;line-height:1.8;word-break:break-all;">'
            . call_user_func($esc, $d['text']) . '</div>'
            . $parentHtml
            . '<table style="margin-top:16px;font-size:13px;color:#66707a;line-height:2;">'
            . '<tr><td style="padding-right:12px;">评论者</td><td>' . call_user_func($esc, $d['author']) . '（' . call_user_func($esc, $d['authorMail']) . '）</td></tr>'
            . '<tr><td style="padding-right:12px;">时间</td><td>' . $d['created'] . '</td></tr>'
            . '<tr><td style="padding-right:12px;">IP</td><td>' . call_user_func($esc, $d['ip']) . '</td></tr>'
            . '<tr><td style="padding-right:12px;">状态</td><td>' . $d['status'] . '</td></tr>'
            . '</table>'
            . '<div style="margin-top:20px;">'
            . '<a href="' . call_user_func($esc, $d['link']) . '" style="display:inline-block;padding:9px 18px;background:' . $accent . ';color:#fff;border-radius:8px;text-decoration:none;font-size:13px;margin-right:10px;">查看文章</a>'
            . '<a href="' . call_user_func($esc, $d['adminUrl']) . '" style="display:inline-block;padding:9px 18px;background:#333f4d;color:#fff;border-radius:8px;text-decoration:none;font-size:13px;">后台管理评论</a>'
            . '</div></div>'
            . '<div style="padding:12px 24px 20px;text-align:center;color:#9aa4ae;font-size:12px;">此邮件由 ' . $site . ' 评论通知功能自动发送</div>'
            . '</div></body></html>';
    }

    /** 发信：优先 SMTP（PHPMailer，与 CommentNotifier 插件同款实现），失败或未配置则回退本机 mail() */
    private static function send($to, $subject, $html)
    {
        $fromName = strval(self::option('title', 'robes.xin'));
        $smtpHost = strval(self::option('cmSmtpHost', ''));

        if ($smtpHost !== '') {
            try {
                $mail = self::phpMailer();
                $mail->setFrom(self::fromAddress(), $fromName);
                $mail->addAddress($to);
                $mail->Subject = $subject;
                $mail->isHTML();
                $mail->Body = $html;
                $mail->AltBody = trim(preg_replace('/\s+/u', ' ', strip_tags($html)));
                $mail->send();
                return array(true, 'SMTP 发送成功');
            } catch (\Throwable $e) {
                self::log('SMTP失败将回退mail(): ' . $e->getMessage());
            }
        }

        $from = self::fromAddress();
        $headers = 'MIME-Version: 1.0' . "\r\n"
            . 'From: ' . self::encodeHeader($fromName) . ' <' . $from . '>' . "\r\n"
            . 'Content-Type: text/html; charset=UTF-8' . "\r\n"
            . 'Content-Transfer-Encoding: base64' . "\r\n"
            . 'Message-ID: <' . uniqid() . '@' . self::mailHost() . '>';

        $body = chunk_split(base64_encode($html));
        $ok = @mail($to, self::encodeHeader($subject), $body, $headers, '-f' . $from);
        $err = '';
        if (!$ok) {
            $e = error_get_last();
            $err = $e ? ' | ' . $e['message'] : '';
        }
        return array($ok, ($ok ? 'mail() 发送成功' : 'mail() 发送失败' . $err));
    }

    /** 发件地址：SMTP 账号优先，否则管理员邮箱 */
    private static function fromAddress()
    {
        $user = strval(self::option('cmSmtpUser', ''));
        if (filter_var($user, FILTER_VALIDATE_EMAIL)) {
            return $user;
        }
        $r = self::recipients();
        if (!empty($r)) {
            return $r[0];
        }
        return 'no-reply@' . self::mailHost();
    }

    private static function mailHost()
    {
        $host = parse_url(strval(self::option('siteUrl')), PHP_URL_HOST);
        return $host ? $host : 'localhost';
    }

    private static function encodeHeader($str)
    {
        return '=?UTF-8?B?' . base64_encode($str) . '?=';
    }

    /** 按主题设置构造 PHPMailer（SMTP），配置与 CommentNotifier 插件一致 */
    private static function phpMailer()
    {
        if (!class_exists('PHPMailer\PHPMailer\PHPMailer')) {
            require_once __DIR__ . '/PHPMailer/Exception.php';
            require_once __DIR__ . '/PHPMailer/PHPMailer.php';
            require_once __DIR__ . '/PHPMailer/SMTP.php';
        }

        $user = strval(self::option('cmSmtpUser', ''));
        if ($user === '') {
            throw new \Exception('已配置 SMTP 服务器但账号为空');
        }

        $secure = strval(self::option('cmSmtpSecure', 'ssl'));
        $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
        $mail->CharSet = \PHPMailer\PHPMailer\PHPMailer::CHARSET_UTF8;
        $mail->Encoding = \PHPMailer\PHPMailer\PHPMailer::ENCODING_BASE64;
        $mail->isSMTP();
        $mail->Host = strval(self::option('cmSmtpHost', ''));
        $mail->Port = intval(self::option('cmSmtpPort', '465'));
        $mail->SMTPAuth = true;
        $mail->Username = $user;
        $mail->Password = strval(self::option('cmSmtpPass', ''));
        $mail->SMTPSecure = in_array($secure, array('ssl', 'tls'), true) ? $secure : '';
        $mail->Timeout = 10;
        $mail->SMTPKeepAlive = false;
        return $mail;
    }

    /** 写运行日志（站点目录之外，避免被公网下载；自动清理超过 64KB 的旧日志） */
    private static function log($msg)
    {
        $file = '/tmp/robes-comment-mail.log';
        if (is_file($file) && @filesize($file) > 65536) {
            @file_put_contents($file, '');
        }
        @file_put_contents($file, '[' . date('Y-m-d H:i:s') . '] ' . $msg . "\n", FILE_APPEND);
    }
}

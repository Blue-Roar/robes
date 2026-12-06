<?php
/**
 * Robes 私密评论 - 主题内实现（不修改 Typecho 核心文件）
 *
 * 任何访客或登录用户勾选“私密”后：
 *   - 站长（administrator）始终可见完整内容
 *   - 评论作者本人可见完整内容（登录用户按 authorId，游客按签名 Cookie）
 *   - 其他访问者只能看到马赛克占位，内容不会输出到页面
 *
 * 由 comment-mail/bootstrap.php 加载，并随邮箱提醒注册的
 * Widget_Feedback:finishComment 钩子一起执行。
 * 私密标记写入 comments.private 字段，前台由 comments.php 按视角遮挡。
 */
if (!defined('__TYPECHO_ROOT_DIR__')) {
    exit;
}

class RobesPrivateComments
{
    /** 记录游客私密评论归属的 Cookie 名（不含前缀） */
    const COOKIE = 'robes_priv';

    /** 单个浏览器最多记住的私密评论条数 */
    const COOKIE_MAX = 60;

    /** 当前浏览器已确认归属的评论缓存 */
    private static $owned = null;

    /**
     * 确保 comments 表存在 private 字段（全新安装时自动补列，无需改核心或手动执行 SQL）
     */
    public static function ensureColumn()
    {
        static $done = false;
        if ($done) {
            return;
        }
        $done = true;

        try {
            $db = \Typecho\Db::get();
            $table = $db->getPrefix() . 'comments';
            $cols = $db->fetchAll("SHOW COLUMNS FROM `{$table}` LIKE 'private'");
            if (empty($cols)) {
                $db->query("ALTER TABLE `{$table}` ADD COLUMN `private` TINYINT(1) NOT NULL DEFAULT 0");
            }
        } catch (\Throwable $e) {
        }
    }

    /** 签名密钥（优先使用 Typecho 安装时生成的 secret） */
    public static function secret()
    {
        try {
            $options = \Widget\Options::alloc();
            $secret = (string) $options->secret;
            return $secret !== '' ? $secret : md5((string) $options->siteUrl);
        } catch (\Throwable $e) {
            return 'robes-private-comments';
        }
    }

    /** 单条评论的归属签名 */
    public static function token($coid)
    {
        return substr(hash_hmac('sha256', 'robes-private|' . (int) $coid, self::secret()), 0, 16);
    }

    /** 当前浏览器是否为该私密评论的作者（游客） */
    public static function owns($coid)
    {
        if (self::$owned === null) {
            self::$owned = array();
            foreach (explode('|', self::rawCookie()) as $item) {
                $parts = explode('.', $item);
                if (count($parts) !== 2) {
                    continue;
                }
                self::$owned[(int) $parts[0]] = (string) $parts[1];
            }
        }

        $coid = (int) $coid;
        return isset(self::$owned[$coid]) && hash_equals(self::token($coid), self::$owned[$coid]);
    }

    /** 读取原始 Cookie（显式带前缀，避免不同入口前缀不一致） */
    private static function rawCookie()
    {
        try {
            $options = \Widget\Options::alloc();
            $key = md5((string) $options->rootUrl) . self::COOKIE;
        } catch (\Throwable $e) {
            return '';
        }

        return isset($_COOKIE[$key]) && is_string($_COOKIE[$key]) ? (string) $_COOKIE[$key] : '';
    }

    /** 记住游客刚提交的私密评论，保证其本人刷新后仍可见 */
    private static function remember($coid)
    {
        $coid = (int) $coid;
        if ($coid <= 0) {
            return;
        }

        $map = array();
        $raw = self::rawCookie();
        if ($raw !== '') {
            foreach (explode('|', $raw) as $item) {
                $parts = explode('.', $item);
                if (count($parts) !== 2) {
                    continue;
                }
                $map[(int) $parts[0]] = (string) $parts[1];
            }
        }

        $map[$coid] = self::token($coid);
        while (count($map) > self::COOKIE_MAX) {
            array_shift($map);
        }

        $value = array();
        foreach ($map as $id => $mac) {
            $value[] = $id . '.' . $mac;
        }

        try {
            $options = \Widget\Options::alloc();
            \Typecho\Cookie::setPrefix((string) $options->rootUrl);
            if (defined('__TYPECHO_COOKIE_OPTIONS__')) {
                \Typecho\Cookie::setOptions(__TYPECHO_COOKIE_OPTIONS__);
            }
            \Typecho\Cookie::set(self::COOKIE, implode('|', $value), 400 * 86400);
        } catch (\Throwable $e) {
        }
    }

    /**
     * 评论完成回调：任意用户勾选“私密”时标记该评论
     *
     * @param object $widget Widget\Feedback 实例（评论已 push 进 row）
     */
    public static function onFinish($widget)
    {
        try {
            $request = \Typecho\Request::getInstance();
            if (!(int) $request->get('private')) {
                return;
            }

            $coid = (int) $widget->coid;
            if ($coid <= 0) {
                return;
            }

            self::ensureColumn();
            $db = \Typecho\Db::get();
            $db->query(
                $db->update('table.comments')
                    ->rows(array('private' => 1))
                    ->where('coid = ?', $coid)
            );

            /* 游客没有账号 id，用签名 Cookie 记住这条私密评论归他本人所有 */
            if ((int) $widget->authorId === 0) {
                self::remember($coid);
            }
        } catch (\Throwable $e) {
            /* 私密标记失败不影响评论本身 */
        }
    }
}

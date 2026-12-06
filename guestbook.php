<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
/**
 * 留言
 *
 * @package custom
 * @type page
 * @title 留言
 *
 */
$this->need('header.php');
?>

<div class="main-body">
    <?php $this->need('sidebar.php'); ?>
    
    <div class="content-area">
        <div class="fade-top" id="fadeTop"></div>
        <div class="content-inner">
            <div class="content-scroll" id="feed">
                <article class="article standalone-page">
                    <?php if ($this->content): ?>
                        <div class="article-content"><?php $this->content(); ?></div>
                    <?php endif; ?>

                    <?php
                    $db = \Typecho\Db::get();
                    $prefix = $db->getPrefix();
                    $siteAuthor = $this->options->screenName;
                    $topCommentersQuery = $db->select('author', 'mail', array('COUNT(coid)' => 'cnt'))
                        ->from($prefix . 'comments')
                        ->where('status = ?', 'approved')
                        ->group('author')
                        ->order('cnt', \Typecho\Db::SORT_DESC)
                        ->limit(10);
                    if ($siteAuthor) $topCommentersQuery->where('author != ?', $siteAuthor);
                    $topCommenters = $db->fetchAll($topCommentersQuery);
                    if (!empty($topCommenters)):
                    ?>
                    <div class="pg-leaderboard">
                        <div class="pg-lb-list">
                            <?php foreach ($topCommenters as $i => $c): ?>
                                <?php
                                $mail = isset($c['mail']) ? trim($c['mail']) : '';
                                $author = isset($c['author']) ? $c['author'] : '匿名';
                                $hash = $mail ? md5(strtolower($mail)) : md5('');
                                $cnt = isset($c['cnt']) ? $c['cnt'] : 0;
                                /* 头像三级回退：weavatar → cravatar → 首字母 SVG，避免单源超时后头像整块消失 */
                                $lbAvatar = 'https://weavatar.com/avatar/' . $hash . '?s=48&d=mp';
                                $lbBackup = 'https://cravatar.cn/avatar/' . $hash . '?s=48&d=mp';
                                $lbInitial = mb_substr(trim(strip_tags($author)), 0, 1, 'UTF-8');
                                if ($lbInitial === '') { $lbInitial = '?'; }
                                $lbDefault = 'data:image/svg+xml;charset=UTF-8,' . rawurlencode(
                                    "<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><rect width='48' height='48' fill='#eef1f4'/><text x='24' y='32' font-size='20' font-family='-apple-system,Segoe UI,sans-serif' text-anchor='middle' fill='#8a94a6'>"
                                    . htmlspecialchars($lbInitial, ENT_QUOTES, 'UTF-8') . "</text></svg>"
                                );
                                ?>
                                <div class="pg-lb-item">
                                    <span class="pg-lb-rank pg-lb-rank-<?php echo min($i + 1, 3); ?>"><?php echo $i + 1; ?></span>
                                    <img class="pg-lb-avatar"
                                         src="<?php echo htmlspecialchars($lbAvatar, ENT_QUOTES, 'UTF-8'); ?>"
                                         data-fallback="<?php echo htmlspecialchars($lbBackup, ENT_QUOTES, 'UTF-8'); ?>"
                                         data-default="<?php echo htmlspecialchars($lbDefault, ENT_QUOTES, 'UTF-8'); ?>"
                                         alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"
                                         onerror="var d=this.dataset;if(!d.s1){d.s1='1';this.src=d.fallback;}else if(!d.s2){d.s2='1';this.src=d.default;}else{this.onerror=null;}">
                                    <span class="pg-lb-name"><?php echo htmlspecialchars($author); ?></span>
                                    <span class="pg-lb-count"><?php echo $cnt; ?> 条</span>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                    <?php endif; ?>

                    <div id="comments">
                        <?php $this->need('comments.php'); ?>
                    </div>
                </article>
            </div>
        </div>
        <div class="fade-bottom" id="fadeBottom"></div>
    </div>

<?php $this->need('footer.php'); ?>

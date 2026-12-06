<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
/**
 * 友情链接
 *
 * @package custom
 * @type page
 * @title 友链
 *
 */
$this->need('header.php');

$allLinks = array();
$db = \Typecho\Db::get();
$prefix = $db->getPrefix();
$tableName = $prefix . 'links';

try {
    $tableExists = false;
    try {
        if (strtolower($db->getAdapterName()) === 'pdomysql' || strpos($db->getAdapterName(), 'Mysql') !== false) {
            $result = $db->query('SHOW TABLES LIKE \'' . $tableName . '\'');
            $tableExists = (bool)$db->fetchRow($result);
        } else {
            $result = $db->query('SELECT name FROM sqlite_master WHERE type=\'table\' AND name=\'' . $tableName . '\'');
            $tableExists = (bool)$db->fetchRow($result);
        }
    } catch (Exception $e2) {
        $tableExists = true;
    }

    if ($tableExists) {
        try {
            $allLinks = $db->fetchAll(
                $db->select()->from($tableName)
                    ->where('state = ?', 1)
                    ->order('`order`', \Typecho\Db::SORT_ASC)
            );
        } catch (Exception $e3) {
            $allLinks = $db->fetchAll(
                $db->select()->from($tableName)
                    ->order('`order`', \Typecho\Db::SORT_ASC)
            );
        }
    } else {
        $allLinks = '__TABLE_MISSING__';
    }
} catch (Exception $e) {
    $allLinks = '__ERROR__';
    $linksError = $e->getMessage();
}

$categories = array();
$linksByCategory = array();
foreach ($allLinks as $link) {
    if (empty($link['url'])) continue;
    $cat = !empty($link['sort']) ? $link['sort'] : '未分类';
    if (!isset($categories[$cat])) {
        $categories[$cat] = 0;
        $linksByCategory[$cat] = array();
    }
    $categories[$cat]++;
    $linksByCategory[$cat][] = $link;
}

function _renderLinkCard($link) {
    $name  = $link['name'] ?? '好友';
    $url   = $link['url'] ?? '#';
    $img   = $link['image'] ?? '';
    $desc  = $link['description'] ?? '';
    $email = $link['email'] ?? '';
    if (empty($img) && !empty($email))
        $img = 'https://weavatar.com/avatar/' . md5(strtolower(trim($email))) . '?s=80&d=mp';
    ?>
    <a href="<?php echo htmlspecialchars($url); ?>" target="_blank" rel="noopener noreferrer" class="link-card" data-url="<?php echo htmlspecialchars($url); ?>">
        <div class="link-avatar">
            <?php if ($img): ?>
                <img src="<?php echo htmlspecialchars($img); ?>" alt="<?php echo htmlspecialchars($name); ?>" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\'link-avatar-text\'>' + '<?php echo mb_substr($name, 0, 1); ?>' + '</div>'">
            <?php else: ?>
                <div class="link-avatar-text"><?php echo mb_substr($name, 0, 1); ?></div>
            <?php endif; ?>
        </div>
        <div class="link-info">
            <div class="link-name"><?php echo htmlspecialchars($name); ?></div>
            <?php if ($desc): ?><div class="link-desc"><?php echo mb_substr($desc, 0, 50); ?></div><?php endif; ?>
            <div class="link-meta">
                <?php if (!empty($link['sort'])): ?>
                    <span class="link-category-tag"><i class="fa-solid fa-tag"></i> <?php echo htmlspecialchars($link['sort']); ?></span>
                <?php endif; ?>
                <span class="link-status" title="检测中"></span>
            </div>
        </div>
        <div class="link-external-icon"><i class="fa-solid fa-arrow-up-right-from-square"></i></div>
    </a>
    <?php
}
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

                    <?php if ($allLinks === '__TABLE_MISSING__'): ?>
                        <div class="links-empty">
                            <i class="fa-solid fa-plug" style="font-size:32px;margin-bottom:12px;display:block;color:var(--text-light);"></i>
                            友情链接数据表不存在，请先启用寒泥友情链接插件
                        </div>
                    <?php elseif ($allLinks === '__ERROR__'): ?>
                        <div class="links-empty">
                            <i class="fa-solid fa-circle-exclamation" style="font-size:32px;margin-bottom:12px;display:block;color:#ef4444;"></i>
                            查询友情链接出错：<?php echo htmlspecialchars($linksError ?? '未知错误'); ?>
                        </div>
                    <?php elseif (empty($allLinks)): ?>
                        <div class="links-empty">
                            <i class="fa-solid fa-link-slash" style="font-size:32px;margin-bottom:12px;display:block;color:var(--text-light);"></i>
                            暂无友情链接，请在后台添加
                        </div>
                    <?php else: ?>
                        <?php $showCat = themeOption('showLinksCategory', '1') == '1' && !empty($categories); ?>
                        <?php
                        $catNames = $showCat ? array_keys($categories) : array();
                        $firstCat = !empty($catNames) ? $catNames[0] : '';
                        ?>

                        <?php if ($showCat): ?>
                        <div class="links-category-tabs" id="linksCategoryTabs">
                            <?php foreach ($categories as $catName => $catCount): ?>
                                <button class="links-cat-tab<?php echo $catName === $firstCat ? ' active' : ''; ?>" data-category="<?php echo htmlspecialchars($catName); ?>">
                                    <?php echo htmlspecialchars($catName); ?>
                                    <span class="links-cat-count"><?php echo $catCount; ?></span>
                                </button>
                            <?php endforeach; ?>
                        </div>

                        <div class="links-category-group" data-category="all" style="display:none">
                            <div class="links-grid">
                                <?php foreach ($allLinks as $link): if (empty($link['url'])) continue; _renderLinkCard($link); endforeach; ?>
                            </div>
                        </div>

                        <?php foreach ($linksByCategory as $catName => $catLinks): ?>
                        <div class="links-category-group" data-category="<?php echo htmlspecialchars($catName); ?>"<?php echo $catName === $firstCat ? '' : ' style="display:none"'; ?>>
                            <div class="links-grid">
                                <?php foreach ($catLinks as $link): _renderLinkCard($link); endforeach; ?>
                            </div>
                        </div>
                        <?php endforeach; ?>

                        <?php else: ?>
                        <div class="links-category-group">
                            <div class="links-grid">
                                <?php foreach ($allLinks as $link): if (empty($link['url'])) continue; _renderLinkCard($link); endforeach; ?>
                            </div>
                        </div>
                        <?php endif; ?>
                    <?php endif; ?>

                    <?php $applySiteName = themeOption('blogName', $this->options->title); ?>
                    <section class="link-apply" id="link-apply">
                        <div class="link-apply-head">
                            <span class="link-apply-icon"><i class="fa-solid fa-handshake"></i></span>
                            <div class="link-apply-head-text">
                                <h3 class="link-apply-title">申请友链</h3>
                                <p class="link-apply-sub">欢迎交换友情链接，点击「立即申请」填写资料即可</p>
                            </div>
                            <a class="link-apply-btn" href="javascript:;" data-cmt-apply-open><i class="fa-solid fa-pen-to-square"></i> 立即申请</a>
                        </div>

                        <div class="link-apply-body">
                            <div class="link-apply-col">
                                <div class="link-apply-col-title"><i class="fa-solid fa-circle-info"></i> 本站信息</div>
                                <ul class="link-apply-list">
                                    <li><span class="lk">名称</span><span class="lv"><?php echo htmlspecialchars($applySiteName); ?></span></li>
                                    <li><span class="lk">地址</span><a class="lv" href="<?php $this->options->siteUrl(); ?>" target="_blank" rel="noopener"><?php $this->options->siteUrl(); ?></a></li>
                                    <li><span class="lk">简介</span><span class="lv"><?php echo htmlspecialchars($this->options->description); ?></span></li>
                                </ul>
                            </div>
                            <div class="link-apply-col">
                                <div class="link-apply-col-title"><i class="fa-solid fa-list-check"></i> 申请要求</div>
                                <ul class="link-apply-rules">
                                    <li><i class="fa-solid fa-check"></i> 内容原创或有一定质量，无违法违规内容</li>
                                    <li><i class="fa-solid fa-check"></i> 站点可正常访问，建议已开启 HTTPS</li>
                                    <li><i class="fa-solid fa-check"></i> 已在贵站添加本站友链</li>
                                    <li><i class="fa-solid fa-check"></i> 保持更新，拒绝纯采集 / 长期停更站点</li>
                                </ul>
                            </div>
                        </div>

                        <div class="link-apply-note">
                            <i class="fa-solid fa-lightbulb"></i>
                            <span>提交后我们会尽快审核，通过后即可展示在上方友链列表中。</span>
                        </div>
                    </section>

                </article>

                <?php $GLOBALS['cmt_apply_mode'] = true; ?>
                <?php $this->need('comments.php'); ?>
            </div>
        </div>
        <div class="fade-bottom" id="fadeBottom"></div>
    </div>

<?php $this->need('footer.php'); ?>

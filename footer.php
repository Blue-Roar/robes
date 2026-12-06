<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
?>

</div>

  <div class="bottom-bar">
    <span><?php echo str_replace('{year}', date('Y'), themeOption('footerText', '&copy; {year} ' . $this->options->title)); ?></span>
    <?php $icp = themeOption('icpText', ''); if ($icp): ?>
    <div class="dot"></div>
    <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer"><?php echo htmlspecialchars($icp); ?></a>
    <?php endif; ?>
    <div class="dot"></div>
    <span>Theme <a href="https://robes.xin/" target="_blank" rel="noopener noreferrer">Robes</a></span>
  </div>
</div>
</div>

<div class="sidebar-overlay" id="sidebarOverlay"></div>

<?php
$this->widget('Widget_Contents_Page_List')->to($tabPages);
$tabItems = array();
while ($tabPages->next()) {
    ob_start(); $tabPages->permalink(); $tabLink = ob_get_clean();
    $tabItems[] = array('title' => $tabPages->title, 'slug' => $tabPages->slug, 'link' => $tabLink);
}
$tabPrimary  = array_slice($tabItems, 0, 3);
$tabOverflow = array_slice($tabItems, 3);
?>
<nav class="mobile-tabbar">
    <a class="mtab<?php if($this->is('index')) echo ' active'; ?>" href="<?php $this->options->siteUrl(); ?>">
        <i class="fa-solid fa-star"></i><span>首页</span>
    </a>
    <?php foreach ($tabPrimary as $tabItem): ?>
        <a class="mtab<?php if($this->is('page', $tabItem['slug'])) echo ' active'; ?>" href="<?php echo $tabItem['link']; ?>">
            <i class="fa-solid <?php echo pageNavIcon($tabItem['title']); ?>"></i><span><?php echo $tabItem['title']; ?></span>
        </a>
    <?php endforeach; ?>
    <?php if ($tabOverflow): ?>
    <button type="button" class="mtab mtab-more" id="mtabMoreBtn" aria-expanded="false" aria-controls="mtabMorePanel">
        <i class="fa-solid fa-ellipsis"></i><span>更多</span>
    </button>
    <?php endif; ?>
</nav>
<?php if ($tabOverflow): ?>
<div class="mtab-more-panel" id="mtabMorePanel">
    <?php foreach ($tabOverflow as $tabItem): ?>
        <a class="mtab-more-item<?php if($this->is('page', $tabItem['slug'])) echo ' active'; ?>" href="<?php echo $tabItem['link']; ?>">
            <i class="fa-solid <?php echo pageNavIcon($tabItem['title']); ?>"></i>
            <span class="mtab-more-title"><?php echo $tabItem['title']; ?></span>
        </a>
    <?php endforeach; ?>
</div>
<?php endif; ?>

<?php if (themeOption('enableLightbox', '1') === '1'): ?>
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="图片查看器" aria-hidden="true">
    <div class="lightbox-toolbar">
        <button class="lightbox-tool" id="lightboxZoomOut" title="缩小 ( - )" aria-label="缩小"><i class="fa-solid fa-magnifying-glass-minus"></i></button>
        <span class="lightbox-zoom-val" id="lightboxZoomVal">100%</span>
        <button class="lightbox-tool" id="lightboxZoomIn" title="放大 ( + )" aria-label="放大"><i class="fa-solid fa-magnifying-glass-plus"></i></button>
        <button class="lightbox-tool" id="lightboxRotate" title="旋转 ( R )" aria-label="旋转"><i class="fa-solid fa-rotate-right"></i></button>
        <button class="lightbox-tool" id="lightboxReset" title="还原 ( 0 )" aria-label="还原"><i class="fa-solid fa-compress"></i></button>
        <a class="lightbox-tool" id="lightboxDownload" title="下载 ( D )" aria-label="下载原图" download><i class="fa-solid fa-download"></i></a>
        <button class="lightbox-tool lightbox-close" id="lightboxClose" title="关闭 ( Esc )" aria-label="关闭"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <button class="lightbox-nav lightbox-prev" id="lightboxPrev" aria-label="上一张"><i class="fa-solid fa-chevron-left"></i></button>
    <div class="lightbox-stage" id="lightboxStage">
        <img id="lightboxPreview" class="lightbox-preview" src="" alt="" aria-hidden="true" draggable="false">
        <div class="lightbox-spinner" id="lightboxSpinner">
            <span class="lb-ring"></span>
            <span class="lb-ring-text">加载原图</span>
        </div>
        <img id="lightboxImg" src="" alt="" draggable="false">
    </div>
    <button class="lightbox-nav lightbox-next" id="lightboxNext" aria-label="下一张"><i class="fa-solid fa-chevron-right"></i></button>
    <div class="lightbox-bottom">
        <div class="lightbox-caption" id="lightboxCaption"></div>
        <div class="lightbox-counter" id="lightboxCounter"></div>
        <div class="lightbox-thumbs" id="lightboxThumbs"></div>
        <div class="lightbox-hint"><i class="fa-regular fa-lightbulb"></i> ← → 切换 · 滚轮/双击缩放 · 拖动平移 · Esc 关闭</div>
    </div>
</div>
<?php endif; ?>

<script>
<?php
/* mermaidTheme：安全取出 MarkdownParse 的主题设置。
   插件未安装时 plugin() 返回 null，直接 ->mermaid_theme 在 PHP 8 会报 Warning 并污染输出，
   因此先判空再取值，并做 JS 转义。 */
$__mpTheme = null;
try {
    $__mp = $this->options->plugin('MarkdownParse');
    if (is_object($__mp) && isset($__mp->mermaid_theme)) {
        $__mpTheme = (string) $__mp->mermaid_theme;
    }
} catch (Exception $e) {
    $__mpTheme = null;
}
if ($__mpTheme === null || $__mpTheme === '') $__mpTheme = 'default';
?>
var ROBES = {
    enableLightbox: <?php echo themeOption("enableLightbox", "1") === "1" ? "true" : "false"; ?>,
    enablePJAX: <?php echo themeOption("enablePJAX", "1") === "1" ? "true" : "false"; ?>,
    enableLinkCheck: <?php echo themeOption("enableLinkCheck", "1") === "1" ? "true" : "false"; ?>,
    darkMode: '<?php echo themeOption("darkMode", "auto"); ?>',
    homeUrl: '<?php $this->options->siteUrl(); ?>',
    themeUrl: '<?php $this->options->themeUrl(); ?>',
    mermaidTheme: <?php echo json_encode($__mpTheme, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); ?>
};
</script>
<?php $v = ROBES_ASSET_VER; ?>
<script src="<?php echo $this->options->themeUrl . '/js/main.v2.js?v=' . $v; ?>" defer></script>
<script src="<?php echo $this->options->themeUrl . '/js/comment-del.js?v=' . $v; ?>" defer></script>
<?php
$customJS = themeOption('customJS', '');
if ($customJS) echo '<script>' . $customJS . '</script>';
?>
<?php $this->footer(); ?>
</body>
</html>

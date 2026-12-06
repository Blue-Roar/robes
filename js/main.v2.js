// ==================== 首页首屏轮播交互（原 index.php 内联脚本） ====================
                (function () {
                    function initHeroStage() {
                        var hero = document.getElementById('hero');
                        var feature = document.getElementById('heroFeature');
                        if (!hero || !feature || feature.dataset.ready === '1') return;

                        var slides = Array.prototype.slice.call(feature.querySelectorAll('.hero-feat'));
                        if (!slides.length) return;
                        feature.dataset.ready = '1';

                        var layers = Array.prototype.slice.call(hero.querySelectorAll('.hero-bg-layer'));
                        var dotsBox = document.getElementById('heroDots');
                        var prev = document.getElementById('heroPrev');
                        var next = document.getElementById('heroNext');
                        var total = slides.length;
                        var fallback = feature.getAttribute('data-fallback') || '';
                        var idx = parseInt(feature.dataset.start, 10);
                        if (isNaN(idx) || idx < 0 || idx >= total) idx = 0;
                        var layerIdx = 0;
                        var firstShown = false;
                        var cache = {};
                        var timer = null;

                        var dots = [];
                        if (dotsBox) {
                            slides.forEach(function (_, i) {
                                var b = document.createElement('button');
                                b.type = 'button';
                                b.className = 'hero-dot' + (i === idx ? ' is-active' : '');
                                b.setAttribute('aria-label', '切换到第 ' + (i + 1) + ' 篇');
                                b.addEventListener('click', function () { goTo(i); restart(); });
                                dotsBox.appendChild(b);
                                dots.push(b);
                            });
                        }

                        function coverOf(i) {
                            return slides[i].getAttribute('data-bg') || '';
                        }

                        function setBg(i) {
                            var url = coverOf(i);
                            if (!url || layers.length < 2) return;
                            var target = layers[1 - layerIdx];
                            /* 首次显示直接呈现；之后切片的淡入保留 */
                            var activate = function (u) {
                                var instant = !firstShown;
                                target.style.backgroundImage = 'url("' + u.replace(/"/g, '\\"') + '")';
                                if (instant) {
                                    firstShown = true;
                                    target.style.transition = 'none';
                                }
                                target.classList.add('is-active');
                                layers[layerIdx].classList.remove('is-active');
                                layerIdx = 1 - layerIdx;
                                if (instant) requestAnimationFrame(function () { target.style.transition = ''; });
                            };
                            var swap = function () { activate(url); };
                            var img = cache[url];
                            if (img && img.complete && img.naturalWidth) { swap(); return; }
                            img = new Image();
                            cache[url] = img;
                            img.onload = swap;
                            img.onerror = function () {
                                /* 外链封面失效时回退到站点横幅图，避免停在上一张 */
                                if (!fallback || fallback === url) return;
                                activate(fallback);
                            };
                            img.src = url;
                        }

                        function preload(i) {
                            var url = coverOf(i);
                            if (!url || cache[url]) return;
                            cache[url] = new Image();
                            cache[url].src = url;
                        }

                        function goTo(n) {
                            if (total < 2) return;
                            var target = ((n % total) + total) % total;
                            if (target === idx) return;
                            slides[idx].classList.remove('is-active');
                            slides[target].classList.add('is-active');
                            if (dots[idx]) dots[idx].classList.remove('is-active');
                            if (dots[target]) dots[target].classList.add('is-active');
                            idx = target;
                            setBg(idx);
                            preload((idx + 1) % total);
                            resetRing();
                        }

                        /* 右箭头按钮的进度环：换片后从头再走一遍 5 秒 */
                        function resetRing() {
                            if (!next) return;
                            next.classList.remove('is-running');
                            void next.offsetWidth;
                            next.classList.add('is-running');
                        }

                        function stop() {
                            if (timer) { clearInterval(timer); timer = null; }
                            hero.classList.add('is-paused');
                        }
                        function play() {
                            stop();
                            hero.classList.remove('is-paused');
                            resetRing();
                            if (total < 2) return;
                            timer = setInterval(function () {
                                if (!document.body.contains(feature)) { stop(); return; }
                                goTo(idx + 1);
                            }, 5000);
                        }
                        function restart() { play(); }

                        if (prev) prev.addEventListener('click', function () { goTo(idx - 1); restart(); });
                        if (next) next.addEventListener('click', function () { goTo(idx + 1); restart(); });
                        hero.addEventListener('mouseenter', stop);
                        hero.addEventListener('mouseleave', play);
                        hero.addEventListener('focusin', stop);

                        var tx = 0, ty = 0;
                        hero.addEventListener('touchstart', function (e) {
                            tx = e.touches[0].clientX; ty = e.touches[0].clientY;
                        }, { passive: true });
                        hero.addEventListener('touchend', function (e) {
                            var t = e.changedTouches[0];
                            var dx = t.clientX - tx, dy = t.clientY - ty;
                            if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                                goTo(idx + (dx < 0 ? 1 : -1));
                                restart();
                            }
                        }, { passive: true });

                        preload((idx + 1) % total);
                        play();
                    }

                    initHeroStage();
                    document.addEventListener('DOMContentLoaded', initHeroStage);
                    if (document.body) {
                        new MutationObserver(initHeroStage).observe(document.body, { childList: true, subtree: true });
                    }
                })();
                

function showToast(msg, type) {
    var el = document.querySelector('.toast-notification');
    if (el) el.remove();
    var t = document.createElement('div');
    t.className = 'toast-notification toast-' + (type || 'success');
    t.innerHTML = '<i class="fa-solid fa-' + (type === 'error' ? 'circle-exclamation' : 'circle-check') + '"></i><span></span>';
    t.querySelector('span').textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function() { t.classList.add('toast-show'); });
    setTimeout(function() { t.classList.remove('toast-show'); setTimeout(function() { t.remove(); }, 400); }, 2000);
}

var hitokotoQuotes = [
    '「世界上只有一种英雄主义，就是看清生活的真相之后依然热爱生活。」—— 罗曼·罗兰',
    '「人生天地之间，若白驱过隙，忽然而已。」—— 庄子',
    '「不乱于心，不困于情，不畏将来，不念过往。」—— 丰子恺',
    '「我们听过无数的道理，却仍旧过不好这一生。」—— 韩寒',
    '「凡是过往，皆为序章。」—— 莎士比亚',
    '「万物皆有裂痕，那是光照进来的地方。」—— 莱昂纳德·科恩',
    '「浮世三千，吱爱有三：日、月与卿。」',
    '「纵有疾风起，人生不言弃。」—— 堀辰雄',
    '「吹灭读书灯，一身都是月。」—— 桂苓',
    '「我们都在阴沟里，但仍有人仰望星空。」—— 王尔德'
];

function initHitokoto() {
    var el = document.getElementById('hitokotoText');
    if (!el) return;
    var idx = Math.floor(Math.random() * hitokotoQuotes.length);
    el.textContent = hitokotoQuotes[idx];
    el.style.cursor = 'pointer';
    el.style.opacity = '1';
    var newEl = el.cloneNode(true);
    if (el.parentNode) el.parentNode.replaceChild(newEl, el);
    newEl.addEventListener('click', function() {
        var ni;
        do { ni = Math.floor(Math.random() * hitokotoQuotes.length); } while (ni === idx && hitokotoQuotes.length > 1);
        idx = ni;
        newEl.style.opacity = '0';
        setTimeout(function() { newEl.textContent = hitokotoQuotes[idx]; newEl.style.opacity = '1'; }, 200);
    });
}

var _heroWeatherCache = null;

var weatherCodeMap = {
    113: ['fa-sun', '晴'], 116: ['fa-cloud-sun', '多云'], 119: ['fa-cloud', '阴'], 122: ['fa-cloud', '阴天'],
    143: ['fa-smog', '薄雾'], 149: ['fa-smog', '烟霾'], 176: ['fa-cloud-sun-rain', '零星小雨'], 179: ['fa-snowflake', '零星阵雪'],
    182: ['fa-cloud-rain', '雨夹雪'], 185: ['fa-cloud-rain', '冻毛毛雨'], 200: ['fa-cloud-bolt', '雷阵雨'],
    227: ['fa-snowflake', '风吹雪'], 230: ['fa-snowflake', '暴风雪'], 248: ['fa-smog', '雾'], 260: ['fa-smog', '冻雾'],
    263: ['fa-cloud-sun-rain', '零星毛毛雨'], 266: ['fa-cloud-rain', '毛毛雨'], 281: ['fa-cloud-rain', '冻毛毛雨'],
    284: ['fa-cloud-rain', '强冻毛毛雨'], 293: ['fa-cloud-rain', '零星小雨'], 296: ['fa-cloud-rain', '小雨'],
    299: ['fa-cloud-showers-heavy', '间歇中雨'], 302: ['fa-cloud-rain', '中雨'], 305: ['fa-cloud-showers-heavy', '间歇大雨'],
    308: ['fa-cloud-showers-heavy', '大雨'], 311: ['fa-cloud-rain', '小雨转冻雨'], 314: ['fa-cloud-rain', '中雨转冻雨'],
    317: ['fa-cloud-rain', '小雨夹雪'], 320: ['fa-cloud-rain', '中雨夹雪'], 323: ['fa-snowflake', '零星小雪'],
    326: ['fa-snowflake', '小雪'], 329: ['fa-snowflake', '零星中雪'], 332: ['fa-snowflake', '中雪'],
    335: ['fa-snowflake', '零星大雪'], 338: ['fa-snowflake', '大雪'], 350: ['fa-cloud-rain', '冰粒'],
    353: ['fa-cloud-sun-rain', '零星小阵雨'], 356: ['fa-cloud-showers-heavy', '中阵雨'],
    359: ['fa-cloud-showers-heavy', '大阵雨'], 362: ['fa-cloud-rain', '小雨夹雪阵'], 365: ['fa-cloud-rain', '中雨夹雪阵'],
    368: ['fa-snowflake', '零星小雪阵'], 371: ['fa-snowflake', '小阵雪'], 374: ['fa-snowflake', '零星中雪阵'],
    377: ['fa-snowflake', '中阵雪'], 386: ['fa-cloud-bolt', '零星雷阵雨'], 389: ['fa-cloud-bolt', '强雷阵雨'],
    392: ['fa-cloud-bolt', '零星雷雪'], 395: ['fa-snowflake', '中雷雪']
};

var weatherDescMap = {
    'Sunny': '晴', 'Clear': '晴', 'Partly cloudy': '多云', 'Cloudy': '阴', 'Overcast': '阴天',
    'Mist': '薄雾', 'Fog': '雾', 'Haze': '霾', 'Smoke': '烟霾', 'Freezing fog': '冻雾',
    'Patchy rain possible': '零星小雨', 'Light drizzle': '毛毛雨', 'Light rain': '小雨',
    'Moderate rain': '中雨', 'Heavy rain': '大雨', 'Patchy light rain': '零星小雨',
    'Thundery outbreaks possible': '雷阵雨', 'Light rain shower': '小阵雨',
    'Moderate or heavy rain shower': '中到大阵雨', 'Patchy light rain with thunder': '零星雷阵雨',
    'Patchy snow possible': '零星小雪', 'Light snow': '小雪', 'Moderate snow': '中雪',
    'Heavy snow': '大雪', 'Blizzard': '暴风雪'
};

function weatherInfo(code, fallbackDesc) {
    var hit = weatherCodeMap[parseInt(code, 10)];
    if (hit) return { icon: hit[0], text: hit[1] };
    var desc = String(fallbackDesc || '').trim();
    return { icon: 'fa-cloud', text: weatherDescMap[desc] || desc || '—' };
}

function renderHeroWeather(box, data) {
    if (!box) return;
    box.classList.remove('is-loading', 'is-error');
    var info = weatherInfo(data.code, data.desc);
    var icon = box.querySelector('.hw-icon');
    var city = box.querySelector('.hw-city');
    var temp = box.querySelector('.hw-temp');
    var desc = box.querySelector('.hw-desc');
    var meta = box.querySelector('.hw-meta');
    if (icon) icon.className = 'fa-solid ' + info.icon + ' hw-icon';
    if (city) city.textContent = data.city || '';
    if (temp) temp.textContent = data.temp + '°';
    if (desc) desc.textContent = info.text;

    if (meta) {
        var parts = [];
        if (data.feels) parts.push('体感 ' + data.feels + '°');
        if (data.humidity) parts.push('湿度 ' + data.humidity + '%');
        if (data.wind) parts.push(data.wind);
        meta.textContent = parts.join(' · ');
    }
}

function initHero() {
    var hero = document.getElementById('hero');
    if (!hero) return;

    initHeroBg();

    bindHeroRec();

    var wbox = document.getElementById('heroWeather');
    if (!wbox || hero.dataset.weather !== '1') return;

    if (_heroWeatherCache) {
        renderHeroWeather(wbox, _heroWeatherCache);
        return;
    }

    wbox.classList.add('is-loading');
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function() { if (ctrl) ctrl.abort(); }, 10000);

    fetch((typeof ROBES !== 'undefined' && ROBES.themeUrl ? ROBES.themeUrl.replace(/\/+$/, '') : '') + '/extras/weather.php', ctrl ? { signal: ctrl.signal } : {})
        .then(function(r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
        .then(function(json) {
            clearTimeout(timer);
            if (!json || !json.ok || !json.temp) throw new Error('empty');
            var data = {
                temp: json.temp, code: json.code, desc: json.desc,
                city: json.city, feels: json.feels, humidity: json.humidity, wind: json.wind
            };
            _heroWeatherCache = data;
            renderHeroWeather(wbox, data);
        })
        .catch(function() {
            clearTimeout(timer);
            wbox.classList.remove('is-loading');
            wbox.classList.add('is-error');
            var temp = wbox.querySelector('.hw-temp');
            var desc = wbox.querySelector('.hw-desc');
            if (temp) temp.textContent = '';
            if (desc) desc.textContent = '天气获取失败';
        });
}

function initHeroBg() {
    var bg = document.querySelector('.hero-bg');
    if (!bg) return;
    var ready = function() { bg.classList.add('active'); };
    if (bg.complete && bg.naturalWidth > 0) ready();
    else {
        bg.addEventListener('load', ready);
        bg.addEventListener('error', function() { bg.style.display = 'none'; });
    }
}

var _heroRecTimer = null;

function stopHeroRecAuto() {
    if (_heroRecTimer) { clearInterval(_heroRecTimer); _heroRecTimer = null; }
}

function bindHeroRec() {
    var rec = document.getElementById('heroRec');
    if (rec && rec.dataset.recBound === '1') return;  
    stopHeroRecAuto();                                 
    if (!rec) return;
    rec.dataset.recBound = '1';

    var track = document.getElementById('heroRecTrack');
    if (!track) return;
    var slides = Array.prototype.slice.call(track.children);
    var total = slides.length;
    if (!total) return;

    var idx = parseInt(rec.dataset.start, 10);
    if (isNaN(idx) || idx < 0 || idx >= total) idx = 0;

    var prev = document.getElementById('heroRecPrev');
    var next = document.getElementById('heroRecNext');
    var wrap = rec.closest ? rec.closest('.hero-rec-wrap') : null;

    var syncNav = function() {
        var off = total < 2;
        if (prev) prev.disabled = off;
        if (next) next.disabled = off;
    };

    var syncProg = function() {
        if (!next) return;
        next.classList.remove('is-running');
        if (total < 2) return;
        void next.offsetWidth;         
        next.classList.add('is-running');
    };

    var setPaused = function(v) {
        if (wrap) wrap.classList.toggle('paused', !!v);
    };

    var show = function(n, dir) {
        if (n === idx || n < 0 || n >= total) return;
        var from = slides[idx], to = slides[n];

        to.style.transition = 'none';
        to.classList.remove('exit-up', 'exit-down');
        to.style.transform = 'translateY(' + (dir > 0 ? 100 : -100) + '%) scale(.96)';
        void to.offsetWidth; 
        to.style.transition = '';
        to.style.transform = '';

        to.classList.add('active');
        from.classList.remove('active');
        from.classList.add(dir > 0 ? 'exit-up' : 'exit-down');

        idx = n;
        syncNav();
        syncProg();
    };

    var go = function(step) {
        if (total < 2) return;
        var n = (idx + step + total) % total;  
        show(n, step);
    };

    var startAuto = function() {
        stopHeroRecAuto();
        if (total < 2) return;
        _heroRecTimer = setInterval(function() { go(1); }, 5000);
    };
    var restartAuto = function() { setPaused(false); startAuto(); };

    if (prev) prev.addEventListener('click', function() { go(-1); restartAuto(); });
    if (next) next.addEventListener('click', function() { go(1); restartAuto(); });
    syncNav();
    syncProg();
    startAuto();
    rec.addEventListener('mouseenter', function() { stopHeroRecAuto(); setPaused(true); });
    rec.addEventListener('mouseleave', restartAuto);
    var sx = null, sy = null;
    rec.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) { sx = null; return; }
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
    }, { passive: true });
    rec.addEventListener('touchend', function(e) {
        if (sx === null) return;
        var t = e.changedTouches[0];
        var dx = t.clientX - sx, dy = t.clientY - sy;
        sx = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    }, { passive: true });
}

function initTheme() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var icon = btn.querySelector('i');
    var darkMode = (typeof ROBES !== 'undefined' && ROBES.darkMode) ? ROBES.darkMode : 'auto';

    if (darkMode === 'light' || darkMode === 'dark') {
        btn.style.display = 'none';
        if (darkMode === 'dark') {
            document.documentElement.classList.add('dark');
            if (icon) icon.className = 'fa-solid fa-sun';
        } else {
            document.documentElement.classList.remove('dark');
            if (icon) icon.className = 'fa-solid fa-moon';
        }
        localStorage.setItem('theme', darkMode);
        return;
    }

    btn.style.display = '';

    if (darkMode === 'switch') {
        if (localStorage.getItem('theme') === 'dark') {
            document.documentElement.classList.add('dark');
            if (icon) icon.className = 'fa-solid fa-sun';
        } else {
            document.documentElement.classList.remove('dark');
            if (icon) icon.className = 'fa-solid fa-moon';
        }
    } else {
        if (!localStorage.getItem('theme')) {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.classList.add('dark');
                if (icon) icon.className = 'fa-solid fa-sun';
            }
        } else if (localStorage.getItem('theme') === 'dark') {
            document.documentElement.classList.add('dark');
            if (icon) icon.className = 'fa-solid fa-sun';
        }
    }

    if (!btn.dataset.bound) {
        btn.dataset.bound = '1';
        btn.addEventListener('click', function() {
            var root = document.documentElement;
            root.classList.add('theme-switching');
            root.classList.toggle('dark');
            var d = root.classList.contains('dark');
            if (icon) icon.className = d ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            localStorage.setItem('theme', d ? 'dark' : 'light');

            var fade = document.createElement('div');
            fade.className = 'theme-fade';
            document.body.appendChild(fade);
            setTimeout(function() { root.classList.remove('theme-switching'); }, 80);
            setTimeout(function() { fade.remove(); }, 400);

            setTimeout(function() {
                showToast(d ? '已切换到深色模式' : '已切换到浅色模式');
            }, 120);
        });
    }
}


function initSectionToggle() {
    var btns = document.querySelectorAll('.section-toggle-btn');
    if (!btns.length) return;
    btns.forEach(function(btn) {
        var targetId = btn.getAttribute('data-target');
        var list = document.getElementById(targetId);
        if (!list) return;

        var collapsed = localStorage.getItem('section_' + targetId) === '1';
        if (collapsed) {
            list.classList.add('collapsed');
            btn.classList.add('collapsed');
        }

        if (!btn.dataset.bound) {
            btn.dataset.bound = '1';
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                var isCollapsed = list.classList.toggle('collapsed');
                btn.classList.toggle('collapsed', isCollapsed);
                localStorage.setItem('section_' + targetId, isCollapsed ? '1' : '0');
            });
        }
    });
}

function smoothScrollTo(el, target, duration) {
    duration = duration || 500;
    var start = el.scrollTop, change = target - start;
    if (!change) return;
    var token = (el.__scrollAnim = (el.__scrollAnim || 0) + 1);
    el.__animating = true;
    var startTime = null;
    function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function step(ts) {
        if (el.__scrollAnim !== token) return;
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / duration, 1);
        el.scrollTop = start + change * easeInOut(p);
        if (p < 1) requestAnimationFrame(step);
        else el.__animating = false;
    }
    requestAnimationFrame(step);
}

var CIRC = 87.96;
function updateScrollUI() {
    var el = document.getElementById('feed');
    var bar = document.querySelector('.scroll-progress-bar'), pctEl = document.getElementById('scrollPct');
    var scrollBtn = document.getElementById('scrollTopBtn');
    if (!el) return;
    var st = el.scrollTop, max = el.scrollHeight - el.clientHeight;
    var pct = max > 0 ? Math.min(100, Math.round(st / max * 100)) : 0;
    el.classList.toggle('fade-top-on', st > 8);
    el.classList.toggle('fade-bottom-on', st + el.clientHeight < el.scrollHeight - 8);
    if (bar) bar.style.strokeDashoffset = max <= 0 ? CIRC : CIRC - (CIRC * pct / 100);
    if (pctEl) {
        if (max <= 0) { pctEl.innerHTML = '<i class="fa-solid fa-ellipsis" style="font-size:10px"></i>'; if (scrollBtn) scrollBtn.title = '内容较少'; }
        else if (st < 50) { pctEl.innerHTML = '<i class="fa-solid fa-arrow-down" style="font-size:10px"></i>'; if (scrollBtn) scrollBtn.title = '滚到底部'; }
        else if (pct >= 99) { pctEl.innerHTML = '<i class="fa-solid fa-arrow-up" style="font-size:10px"></i>'; if (scrollBtn) scrollBtn.title = '回到顶部'; }
        else { pctEl.textContent = pct; if (scrollBtn) scrollBtn.title = pct + '%'; }
    }
}

var sidebarOverlay = document.getElementById('sidebarOverlay');
function openSidebar() {
    var sb = document.querySelector('.sidebar');
    if (sb) sb.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeSidebar() {
    var sb = document.querySelector('.sidebar');
    if (sb) sb.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}
function bindSidebarAutoClose() {
    document.querySelectorAll('.sidebar .nav-item').forEach(function(item) {
        if (item.dataset.sbBound) return;
        item.dataset.sbBound = '1';
        item.addEventListener('click', function() { if (window.innerWidth <= 768) closeSidebar(); });
    });
}
function bindMobileMenuBtn() {
    var btn = document.getElementById('mobileMenuBtn');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function() { openSidebar(); });
}
function syncMobileTabbar() {
    var bar = document.querySelector('.mobile-tabbar');
    if (!bar) return;
    var path = location.pathname.replace(/\/+$/, '') || '/';
    bar.querySelectorAll('a.mtab').forEach(function(a) {
        var p;
        try { p = (new URL(a.href, location.href)).pathname.replace(/\/+$/, '') || '/'; }
        catch (e) { return; }
        a.classList.toggle('active', p === path);
    });
}
function bindMobileTabbarMore() {
    var btn = document.getElementById('mtabMoreBtn');
    var panel = document.getElementById('mtabMorePanel');
    if (!btn || !panel || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    function setOpen(open) {
        panel.classList.toggle('open', open);
        btn.classList.toggle('active', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        setOpen(!panel.classList.contains('open'));
    });
    panel.addEventListener('click', function(e) {
        if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', function(e) {
        if (!panel.classList.contains('open')) return;
        if (panel.contains(e.target) || btn.contains(e.target)) return;
        setOpen(false);
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') setOpen(false);
    });
}
function bindSiteInfo() {
    var btn = document.getElementById('siteInfoBtn');
    var pop = document.getElementById('siteInfoPop');
    if (!btn || !pop || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        pop.classList.toggle('active');
    });
    document.addEventListener('click', function(e) {
        if (!pop.contains(e.target)) pop.classList.remove('active');
    });
}

function sharePost(url, title) {
    if (navigator.share) navigator.share({ title: title, url: url });
    else if (navigator.clipboard) {
        navigator.clipboard.writeText(url)
            .then(function() { showToast('链接已复制', 'success'); })
            .catch(function() { showToast('复制失败，请手动复制', 'error'); });
    } else {
        var ta = document.createElement('textarea');
        ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showToast('链接已复制', 'success'); }
        catch (_e) { showToast('复制失败，请手动复制', 'error'); }
        ta.remove();
    }
}


var LB = {
    items: [], idx: 0,
    scale: 1, tx: 0, ty: 0, rot: 0,
    active: false, globalBound: false,
    drag: null, pinch: null, swipe: null,
    token: 0
};

function _lbEls() {
    return {
        box: document.getElementById('lightbox'),
        stage: document.getElementById('lightboxStage'),
        img: document.getElementById('lightboxImg'),
        preview: document.getElementById('lightboxPreview'),
        cap: document.getElementById('lightboxCaption'),
        ctr: document.getElementById('lightboxCounter'),
        thumbs: document.getElementById('lightboxThumbs'),
        prev: document.getElementById('lightboxPrev'),
        next: document.getElementById('lightboxNext'),
        dl: document.getElementById('lightboxDownload')
    };
}

function _lbItem(im) {
    return {
        src: im.getAttribute('data-original') || im.currentSrc || im.getAttribute('src') || im.src,
        thumb: im.getAttribute('data-thumb') || '',
        caption: (im.getAttribute('alt') || '').trim()
    };
}

function _lbCollect(cell) {
    var imgs, grid = cell.closest ? cell.closest('.img-grid, .photo-grid') : null;
    if (grid) {
        imgs = Array.prototype.slice.call(grid.querySelectorAll('.img-cell img, .photo-item img, .photo-single img'));
    } else if (cell.tagName === 'IMG' && cell.closest('.article-content')) {
        imgs = Array.prototype.slice.call(document.querySelectorAll('.article-content img')).filter(function(i) {
            return !i.closest('.img-cell, .photo-item, .photo-single, .img-grid, .photo-grid');
        });
    } else {
        var only = cell.tagName === 'IMG' ? cell : (cell.querySelector('img') || cell);
        imgs = [only];
    }
    var start = 0;
    if (cell.tagName === 'IMG') start = imgs.indexOf(cell);
    else { var inner = cell.querySelector('img'); start = inner ? imgs.indexOf(inner) : 0; }
    return { items: imgs.map(_lbItem), start: Math.max(0, start) };
}

function _lbApply() {
    var el = _lbEls();
    if (!el.img) return;
    el.img.style.transform = 'translate3d(' + LB.tx + 'px,' + LB.ty + 'px,0) rotate(' + LB.rot + 'deg) scale(' + LB.scale + ')';
    if (el.box) el.box.classList.toggle('zoomed', LB.scale > 1.01);
    var zv = document.getElementById('lightboxZoomVal');
    if (zv) zv.textContent = Math.round(LB.scale * 100) + '%';
    var rb = document.getElementById('lightboxRotate');
    if (rb) rb.classList.toggle('is-active', (LB.rot % 360) !== 0);
}

function _lbClamp() {
    var el = _lbEls();
    if (!el.img) return;
    if (LB.scale <= 1.001) { LB.scale = 1; LB.tx = 0; LB.ty = 0; return; }
    var r = el.img.getBoundingClientRect();
    var maxX = Math.max(0, (r.width - window.innerWidth) / 2 + 60);
    var maxY = Math.max(0, (r.height - window.innerHeight) / 2 + 60);
    LB.tx = Math.max(-maxX, Math.min(maxX, LB.tx));
    LB.ty = Math.max(-maxY, Math.min(maxY, LB.ty));
}

function _lbZoomAt(newScale, cx, cy) {
    var el = _lbEls();
    if (!el.img) return;
    newScale = Math.max(1, Math.min(6, newScale));
    if (Math.abs(newScale - LB.scale) < 0.001) return;
    var rotated = (LB.rot % 360) !== 0;
    if (rotated || typeof cx !== 'number') {
        LB.scale = newScale;
        if (LB.scale <= 1.001) { LB.scale = 1; LB.tx = 0; LB.ty = 0; }
        _lbClamp(); _lbApply(); return;
    }
    var r = el.img.getBoundingClientRect();
    var c0x = (r.left + r.width / 2) - LB.tx;
    var c0y = (r.top + r.height / 2) - LB.ty;
    var ratio = newScale / LB.scale;
    LB.tx = (cx - c0x) - ratio * ((cx - c0x) - LB.tx);
    LB.ty = (cy - c0y) - ratio * ((cy - c0y) - LB.ty);
    LB.scale = newScale;
    if (LB.scale <= 1.001) { LB.scale = 1; LB.tx = 0; LB.ty = 0; }
    _lbClamp(); _lbApply();
}

function _lbRotate() {
    LB.rot = (LB.rot + 90) % 360;
    LB.scale = 1; LB.tx = 0; LB.ty = 0;
    _lbApply();
}

function _lbBuildThumbs() {
    var el = _lbEls();
    if (!el.thumbs) return;
    if (LB.items.length < 2) { el.thumbs.innerHTML = ''; return; }
    el.thumbs.innerHTML = '';
    LB.items.forEach(function(it, i) {
        var b = document.createElement('div');
        b.className = 'lightbox-thumb' + (i === LB.idx ? ' active' : '');
        var t = document.createElement('img');
        t.src = it.thumb || it.src; t.alt = ''; t.loading = 'lazy';
        b.appendChild(t);
        b.addEventListener('click', function(e) {
            e.stopPropagation();
            var dir = i > LB.idx ? 1 : (i < LB.idx ? -1 : 0);
            LB.idx = i; _lbRender(dir);
        });
        el.thumbs.appendChild(b);
    });
    var act = el.thumbs.querySelector('.lightbox-thumb.active');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function _lbPrefetch() {
    if (LB.items.length < 2) return;
    LB._prefetch = LB._prefetch || [];
    [1, -1].forEach(function(d) {
        var n = LB.items[(LB.idx + d + LB.items.length) % LB.items.length];
        if (n && n.src) {
            var im = new Image();
            im.src = n.src;
            LB._prefetch.push(im);            // 保留引用，避免被垃圾回收导致不预载
            if (LB._prefetch.length > 8) LB._prefetch.shift();
        }
    });
}

function _lbSlide(dir) {
    var el = _lbEls();
    if (!el.img || !dir) return;
    var cls = dir > 0 ? 'lb-slide-right' : 'lb-slide-left';
    el.img.classList.remove('lb-slide-right', 'lb-slide-left');
    void el.img.offsetWidth;   
    el.img.classList.add(cls);
}

function _lbShowItem(img, item, token, dir, cached) {
    var done = false;
    var started = Date.now();

    function apply() {
        if (token !== LB.token) return;
        var el = _lbEls();
        if (el.box) el.box.classList.remove('no-anim');
        void img.offsetWidth;
        img.classList.remove('lb-loading');
        if (el.preview) el.preview.classList.remove('is-on');
        if (el.box) el.box.classList.remove('is-loading');
        _lbSlide(dir);
        _lbPrefetch();
    }

    /* 已在缓存里：直接显示，不出现加载动画 */
    if (cached) { apply(); return; }

    function finish() {
        if (done) return;
        done = true;
        img.removeEventListener('load', finish);
        img.removeEventListener('error', finish);
        if (token !== LB.token) return;
        var elapsed = Date.now() - started;
        /* 缓存命中（瞬间完成）直接显示；真正联网加载时才让动画至少停留 220ms */
        if (elapsed < 60) { apply(); return; }
        setTimeout(apply, Math.max(0, 220 - elapsed));
    }
    img.addEventListener('load', finish);
    img.addEventListener('error', finish);
    if (img.complete && img.naturalWidth > 0) finish();
}

function _lbRender(dir) {
    var el = _lbEls();
    if (!el.box || !el.img) return;
    var item = LB.items[LB.idx];
    if (!item) return;

    LB.scale = 1; LB.tx = 0; LB.ty = 0; LB.rot = 0;
    el.box.classList.add('no-anim');
    _lbApply();

    var token = (LB.token = LB.token + 1);
    var cached = false;

    el.box.classList.remove('is-loading');
    el.img.classList.remove('lb-loading');
    el.img.setAttribute('alt', item.caption || '');
    el.img.src = item.src;
    cached = el.img.complete && el.img.naturalWidth > 0;

    if (!cached) {
        el.box.classList.add('is-loading');
        el.img.classList.add('lb-loading');
    }

    /* 原图未到之前，先铺一层模糊小图 */
    if (el.preview) {
        if (cached) {
            el.preview.classList.remove('is-on');
        } else {
            el.preview.src = item.thumb || item.src;
            el.preview.classList.add('is-on');
        }
    }

    _lbShowItem(el.img, item, token, dir, cached);

    if (el.cap) el.cap.textContent = item.caption || '';
    var multi = LB.items.length > 1;
    if (el.ctr) el.ctr.textContent = multi ? (LB.idx + 1) + ' / ' + LB.items.length : '';
    if (el.prev) el.prev.style.display = multi ? 'flex' : 'none';
    if (el.next) el.next.style.display = multi ? 'flex' : 'none';
    if (el.dl) el.dl.href = item.src;
    _lbBuildThumbs();
}

function _lbOpen(items, start) {
    var el = _lbEls();
    if (!el.box || !items || !items.length) return;
    LB.items = items;
    LB.idx = Math.max(0, Math.min(items.length - 1, start || 0));
    LB.active = true;
    el.box.classList.add('active');
    el.box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-open');
    _lbRender();
}

function _lbClose() {
    var el = _lbEls();
    if (!el.box) return;
    LB.active = false;
    LB.token = LB.token + 1;   
    el.box.classList.remove('active', 'zoomed', 'dragging', 'pinching', 'is-loading');
    el.box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-open');
    if (el.img) { el.img.style.transform = ''; el.img.classList.remove('lb-loading'); el.img.removeAttribute('src'); }
    if (el.preview) { el.preview.classList.remove('is-on'); el.preview.removeAttribute('src'); }
    LB.scale = 1; LB.tx = 0; LB.ty = 0; LB.rot = 0;
    LB.items = []; LB.idx = 0;
}

function _lbGo(step) {
    if (LB.items.length < 2) return;
    LB.idx = (LB.idx + step + LB.items.length) % LB.items.length;
    _lbRender(step);
}

function _lbFileName(url) {
    try {
        var u = new URL(url, location.href);
        var name = decodeURIComponent(u.pathname.split('/').pop() || '');
        if (!name || name.indexOf('.') === -1) name = 'image-' + Date.now() + '.jpg';
        return name;
    } catch (_e) { return 'image-' + Date.now() + '.jpg'; }
}

function _lbDownload() {
    var item = LB.items[LB.idx];
    if (!item) return;
    var name = _lbFileName(item.src);
    var save = function(url, revoke) {
        var a = document.createElement('a');
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        if (revoke) setTimeout(function() { URL.revokeObjectURL(url); }, 5000);
        showToast('图片已开始下载', 'success');
    };
    if (typeof fetch === 'function') {
        fetch(item.src, { mode: 'cors' })
            .then(function(r) { if (!r.ok) throw 0; return r.blob(); })
            .then(function(b) { save(URL.createObjectURL(b), true); })
            .catch(function() {
                window.open(item.src, '_blank', 'noopener');
                showToast('已在新窗口打开原图', 'success');
            });
    } else {
        window.open(item.src, '_blank', 'noopener');
    }
}

function _lbDist(t) {
    var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
}
function _lbMid(t) {
    return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 };
}

function _lbBindGlobal() {
    if (LB.globalBound) return;
    var el = _lbEls();
    if (!el.box || !el.stage || !el.img) return;
    LB.globalBound = true;

    document.addEventListener('keydown', function(e) {
        if (!LB.active) return;
        var k = e.key;
        if (k === 'Escape') { e.preventDefault(); _lbClose(); }
        else if (k === 'ArrowLeft') { e.preventDefault(); _lbGo(-1); }
        else if (k === 'ArrowRight') { e.preventDefault(); _lbGo(1); }
        else if (k === '+' || k === '=') { e.preventDefault(); _lbZoomAt(LB.scale * 1.3); }
        else if (k === '-' || k === '_') { e.preventDefault(); _lbZoomAt(LB.scale / 1.3); }
        else if (k === '0') { e.preventDefault(); LB.scale = 1; LB.tx = 0; LB.ty = 0; LB.rot = 0; _lbApply(); }
        else if (k === 'r' || k === 'R') { e.preventDefault(); _lbRotate(); }
        else if (k === 'd' || k === 'D') { e.preventDefault(); _lbDownload(); }
    });

    document.addEventListener('wheel', function(e) {
        if (!LB.active) return;
        if (!el.stage.contains(e.target)) return;
        e.preventDefault();
        _lbZoomAt(LB.scale * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX, e.clientY);
    }, { passive: false });

    el.box.addEventListener('click', function(e) {
        if (e.target === el.box || e.target === el.stage) _lbClose();
    });

    el.img.addEventListener('dblclick', function(e) {
        e.preventDefault();
        if (LB.scale > 1.01) { LB.scale = 1; LB.tx = 0; LB.ty = 0; _lbApply(); }
        else _lbZoomAt(2.5, e.clientX, e.clientY);
    });

    el.img.addEventListener('mousedown', function(e) {
        if (LB.scale <= 1) return;
        e.preventDefault();
        LB.drag = { x: e.clientX, y: e.clientY, tx: LB.tx, ty: LB.ty };
        el.box.classList.add('dragging');
    });
    document.addEventListener('mousemove', function(e) {
        if (!LB.drag) return;
        LB.tx = LB.drag.tx + (e.clientX - LB.drag.x);
        LB.ty = LB.drag.ty + (e.clientY - LB.drag.y);
        _lbClamp(); _lbApply();
    });
    document.addEventListener('mouseup', function() {
        if (!LB.drag) return;
        LB.drag = null;
        el.box.classList.remove('dragging');
    });

    el.stage.addEventListener('touchstart', function(e) {
        if (e.touches.length === 2) {
            LB.pinch = { d: _lbDist(e.touches), s: LB.scale };
            LB.swipe = null;
            el.box.classList.add('pinching');
        } else if (e.touches.length === 1) {
            var t = e.touches[0];
            LB.swipe = { x: t.clientX, y: t.clientY, tx: LB.tx, ty: LB.ty, moved: false };
        }
    }, { passive: true });

    el.stage.addEventListener('touchmove', function(e) {
        if (e.touches.length === 2 && LB.pinch) {
            e.preventDefault();
            var mid = _lbMid(e.touches);
            _lbZoomAt(LB.pinch.s * (_lbDist(e.touches) / LB.pinch.d), mid.x, mid.y);
        } else if (e.touches.length === 1 && LB.swipe) {
            var t = e.touches[0];
            var dx = t.clientX - LB.swipe.x, dy = t.clientY - LB.swipe.y;
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) LB.swipe.moved = true;
            if (LB.scale > 1) {
                e.preventDefault();
                LB.tx = LB.swipe.tx + dx;
                LB.ty = LB.swipe.ty + dy;
                _lbClamp(); _lbApply();
            }
        }
    }, { passive: false });

    el.stage.addEventListener('touchend', function(e) {
        if (LB.pinch && e.touches.length < 2) {
            LB.pinch = null;
            el.box.classList.remove('pinching');
            if (LB.scale <= 1.01) { LB.scale = 1; LB.tx = 0; LB.ty = 0; _lbApply(); }
        }
        if (LB.swipe && e.touches.length === 0) {
            var s = LB.swipe;
            LB.swipe = null;
            if (LB.scale <= 1 && s.moved && e.changedTouches[0]) {
                var dx = e.changedTouches[0].clientX - s.x;
                var dy = e.changedTouches[0].clientY - s.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) _lbGo(dx < 0 ? 1 : -1);
            }
        }
    }, { passive: true });
}

function _lbBindControls() {
    var on = function(id, fn) {
        var el = document.getElementById(id);
        if (el) el.onclick = function(e) { e.preventDefault(); e.stopPropagation(); fn(); };
    };
    var lbImg = _lbEls().img;
    if (lbImg) lbImg.addEventListener('animationend', function() {
        lbImg.classList.remove('lb-slide-right', 'lb-slide-left');
    });
    on('lightboxZoomIn', function() { _lbZoomAt(LB.scale * 1.3); });
    on('lightboxZoomOut', function() { _lbZoomAt(LB.scale / 1.3); });
    on('lightboxReset', function() { LB.scale = 1; LB.tx = 0; LB.ty = 0; LB.rot = 0; _lbApply(); });
    on('lightboxRotate', _lbRotate);
    on('lightboxClose', _lbClose);
    on('lightboxDownload', _lbDownload);
    on('lightboxPrev', function() { _lbGo(-1); });
    on('lightboxNext', function() { _lbGo(1); });
}

function bindLightbox() {
    if (typeof ROBES === 'undefined' || !ROBES.enableLightbox) return;
    if (!document.getElementById('lightbox')) return;
    _lbBindGlobal();
    _lbBindControls();

    var isIndex = document.body.dataset.page === 'index';
    if (!isIndex) {
        document.querySelectorAll('.img-cell:not([data-lb]), .photo-item:not([data-lb]), .photo-single:not([data-lb])').forEach(function(cell) {
            cell.dataset.lb = '1';
            cell.addEventListener('click', function() {
                var g = _lbCollect(cell);
                _lbOpen(g.items, g.start);
            });
        });
    }
    document.querySelectorAll('.article-content img:not([data-lb])').forEach(function(img) {
        if (img.closest('.img-cell, .photo-item, .photo-single, .img-grid, .photo-grid')) return;
        img.dataset.lb = '1';
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            var g = _lbCollect(img);
            _lbOpen(g.items, g.start);
        });
    });
}

function bindSortTabs() {
    var tabs = document.querySelectorAll('#sortTabs .content-tab');
    if (!tabs.length) return;
    var ct = document.querySelector('.content-scroll');
    if (!ct) return;
    if (!ct.dataset.origOrder) {
        var cards0 = Array.from(ct.querySelectorAll('.post-card[data-views], .post-card-simple[data-views]'));
        ct.dataset.origOrder = cards0.map(function(c) { return c.dataset.views + ':' + c.dataset.comments; }).join(',');
    }
    tabs.forEach(function(tab) {
        if (tab.dataset.sortBound) return;
        tab.dataset.sortBound = '1';
        tab.addEventListener('click', function() {
            tabs.forEach(function(t) { t.classList.remove('active'); });
            tab.classList.add('active');
            var sort = tab.dataset.sort;
            var all = Array.from(ct.querySelectorAll('.post-card[data-views], .post-card-simple[data-views]'));
            if (!all.length) return;
            var pg = ct.querySelector('.pagination');
            if (sort === 'default') {
                var orig = ct.dataset.origOrder.split(',');
                all.sort(function(a, b) { return orig.indexOf(a.dataset.views + ':' + a.dataset.comments) - orig.indexOf(b.dataset.views + ':' + b.dataset.comments); });
            } else {
                all.sort(function(a, b) { return parseInt(b.dataset[sort]) - parseInt(a.dataset[sort]); });
            }
            all.forEach(function(c) { ct.insertBefore(c, pg); });
            retriggerWaterfall(ct);
        });
    });
}

// ── 评论无感验证（PoW + 行为信号 + 蜜罐） ──
var VF = (function() {
    var MIN_WAIT = 1200;     
    var SOLVE_TIMEOUT = 30000;
    var s = {
        token: '', nonce: '', difficulty: 4, proof: '',
        ready: false, bot: false, startedAt: 0, beh: 0, pending: null
    };
    var sigBound = false;

    function base() {
        return (window.ROBES && ROBES.themeUrl) ? ROBES.themeUrl.replace(/\/+$/, '') : '';
    }

    function pill(text, state) {
        var el = document.getElementById('vf-pill');
        if (!el) return;
        var t = el.querySelector('.vf-text');
        if (t) t.textContent = text;
        el.setAttribute('data-state', state || 'idle');
    }

    function needed(form) {
        return !!(form && form.querySelector && form.querySelector('input[name="vf_token"]'));
    }

    function bindSignals() {
        if (sigBound) return;
        sigBound = true;
        var bump = function() { if (s.beh < 9999) s.beh++; };
        ['mousemove', 'mousedown', 'pointermove', 'keydown', 'touchstart', 'scroll'].forEach(function(ev) {
            document.addEventListener(ev, bump, { passive: true, capture: true });
        });
        try { if (navigator.webdriver === true) s.bot = true; } catch (e) {}
    }

    function solveInWorker(nonce, difficulty) {
        return new Promise(function(resolve, reject) {
            var w;
            try { w = new Worker(base() + '/js/pow-worker.js'); }
            catch (e) { reject(e); return; }
            var done = false;
            var timer = setTimeout(function() {
                if (done) return;
                done = true;
                try { w.terminate(); } catch (e) {}
                reject(new Error('timeout'));
            }, SOLVE_TIMEOUT);
            w.onmessage = function(ev) {
                var d = ev.data || {};
                if (d.type === 'progress') { pill('正在验证…', 'solving'); return; }
                if (done) return;
                if (d.type === 'solved') {
                    done = true; clearTimeout(timer);
                    try { w.terminate(); } catch (e) {}
                    resolve(d.result && d.result.proof);
                } else if (d.type === 'error') {
                    done = true; clearTimeout(timer);
                    try { w.terminate(); } catch (e) {}
                    reject(new Error(d.message || 'worker'));
                }
            };
            w.onerror = function() {
                if (done) return;
                done = true; clearTimeout(timer);
                try { w.terminate(); } catch (e) {}
                reject(new Error('worker'));
            };
            w.postMessage({ cmd: 'solve', nonce: nonce, difficulty: difficulty });
        });
    }

    /** Worker 不可用时的降级：用 WebCrypto 分批计算，避免阻塞主线程 */
    function solveInMain(nonce, difficulty) {
        return new Promise(function(resolve, reject) {
            if (!window.crypto || !crypto.subtle || !window.TextEncoder) { reject(new Error('no crypto')); return; }
            var prefix = '';
            for (var i = 0; i < Math.max(1, difficulty); i++) prefix += '0';
            var enc = new TextEncoder();
            var t0 = Date.now();
            var counter = 0;
            var BATCH = 64;
            function loop() {
                var n = 0;
                function one() {
                    var p = String(counter++);
                    crypto.subtle.digest('SHA-256', enc.encode(nonce + p)).then(function(buf) {
                        var arr = new Uint8Array(buf), hex = '';
                        for (var i = 0; i < arr.length; i++) hex += (arr[i] < 16 ? '0' : '') + arr[i].toString(16);
                        if (hex.indexOf(prefix) === 0) { resolve(p); return; }
                        if (++n >= BATCH) {
                            if (Date.now() - t0 > SOLVE_TIMEOUT) { reject(new Error('timeout')); return; }
                            pill('正在验证…', 'solving');
                            setTimeout(loop, 0);
                        } else { one(); }
                    }, reject);
                }
                one();
            }
            loop();
        });
    }

    function solve(nonce, difficulty) {
        if (typeof Worker === 'undefined') return solveInMain(nonce, difficulty);
        return solveInWorker(nonce, difficulty).catch(function() { return solveInMain(nonce, difficulty); });
    }

    function ensure() {
        if (s.ready && s.proof) return Promise.resolve();
        if (s.pending) return s.pending;
        if (s.bot) { pill('环境异常', 'fail'); return Promise.reject(new Error('bot')); }

        pill('正在验证…', 'solving');
        s.startedAt = Date.now();

        s.pending = fetch(base() + '/verify.php?action=challenge', { credentials: 'same-origin', cache: 'no-store' })
            .then(function(r) { return r.json(); })
            .then(function(d) {
                if (!d || !d.ok || !d.token) throw new Error('challenge');
                s.token = d.token;
                s.nonce = d.nonce;
                s.difficulty = d.difficulty || 4;
                return solve(s.nonce, s.difficulty);
            })
            .then(function(proof) {
                if (!proof) throw new Error('proof');
                var wait = MIN_WAIT - (Date.now() - s.startedAt);
                return new Promise(function(res) { setTimeout(res, wait > 0 ? wait : 0); }).then(function() { return proof; });
            })
            .then(function(proof) {
                s.proof = proof;
                s.ready = true;
                pill('已就绪', 'ok');
            })
            .catch(function(err) {
                s.pending = null;
                pill('验证失败', 'fail');
                throw err;
            });
        return s.pending;
    }

    function attach(form) {
        if (!needed(form)) return;
        if (form.dataset.vfBound) return;
        form.dataset.vfBound = '1';
        bindSignals();
        s.token = ''; s.nonce = ''; s.proof = ''; s.ready = false; s.pending = null; s.startedAt = 0;
        ensure().catch(function() {});
    }

    function fill(form) {
        if (!needed(form)) return;
        var set = function(name, val) {
            var el = form.querySelector('input[name="' + name + '"]');
            if (el) el.value = val == null ? '' : String(val);
        };
        set('vf_token', s.token);
        set('vf_proof', s.proof);
        set('vf_elapsed', s.startedAt ? Date.now() - s.startedAt : 0);
        set('vf_beh', s.beh);
    }

    function invalidate(form) {
        if (!needed(form)) return;
        s.token = ''; s.proof = ''; s.ready = false; s.pending = null; s.startedAt = 0;
        pill('正在验证…', 'solving');
        ensure().catch(function() {});
    }

    return {
        needed: needed,
        attach: attach,
        prepare: ensure,
        fill: fill,
        invalidate: invalidate,
        isReady: function() { return s.ready && !!s.proof; }
    };
})();

var _commentSubmitting = false;

document.addEventListener('submit', function(e) {
    var form = e.target;
    if (!form || form.id !== 'comment-form') return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    doCommentSubmit(form);
}, true);

/* Ctrl / Cmd + Enter 提交，与表单上的快捷键提示保持一致 */
document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey)) return;
    var form = e.target && e.target.form;
    if (!form || form.id !== 'comment-form') return;
    e.preventDefault();
    if (typeof form.requestSubmit === 'function') form.requestSubmit();
    else doCommentSubmit(form);
});

/**
 * Typecho 评论提交流程（全面排查版）
 *
 * Typecho comment action 行为：
 *   成功 → 302 重定向到文章页
 *   失败 → 200 返回带错误信息的 HTML 页面
 *
 * 关键判断逻辑：
 *   1. response.url ≠ action → 浏览器跟了重定向 → Typecho 走了 302 → 评论成功
 *   2. response.url = action → Typecho 没有重定向 → 需要检查是否有错误
 *   3. 如果没有检测到任何错误信息但 Typecho 也没重定向 → 可能是评论被过滤/静默拒绝
 */
function doCommentSubmit(form) {
    if (_commentSubmitting) return;

    var ta = form.querySelector('textarea[name="text"]');
    var text = ta ? ta.value.trim() : '';
    if (!text) { showToast('请输入评论内容', 'error'); if (ta) ta.focus(); return; }

    /* 网址（个人主页）服务端为必填项，提前拦截，避免用户只看到 HTTP 500 */
    var urlInput = form.querySelector('input[name="url"]');
    if (urlInput && !urlInput.value.trim()) {
        showToast('请填写网址（个人主页），该字段为必填项', 'error');
        urlInput.focus();
        return;
    }

    if (VF.needed(form) && !VF.isReady()) {
        var vbtn = form.querySelector('#comment-submit');
        var vorig = vbtn ? vbtn.innerHTML : '';
        if (vbtn) { vbtn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> 验证中…'; vbtn.disabled = true; }
        VF.prepare(form).then(function() {
            if (vbtn) { vbtn.innerHTML = vorig; vbtn.disabled = false; }
            doCommentSubmit(form);
        }, function() {
            if (vbtn) { vbtn.innerHTML = vorig; vbtn.disabled = false; }
            showToast('人机验证未通过，请刷新页面后重试', 'error');
        });
        return;
    }

    _commentSubmitting = true;
    var savedText = text;
    var btn = form.querySelector('#comment-submit');
    var orig = btn ? btn.innerHTML : '';
    if (btn) { btn.style.minWidth = btn.offsetWidth + 'px'; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 提交中…'; btn.disabled = true; }

    if (VF.needed(form)) VF.fill(form);

    var fd = new FormData(form);
    var action = form.getAttribute('action');
    if (!action || action === '#') action = location.href;

    fetch(action, { method: 'POST', body: fd, credentials: 'same-origin' })
    .then(function(response) {

        if (!response.ok) {
            return response.text().then(function(html) {
                var ct0 = (response.headers && response.headers.get) ? response.headers.get('content-type') || '' : '';
                var msg = '';
                if (ct0.indexOf('json') !== -1) {
                    try {
                        var jd = JSON.parse(html);
                        msg = jd.message || jd.error || jd.msg || '';
                    } catch (_je) {}
                }
                showToast(msg || _extractErrMsg(html) || '提交失败，请检查昵称、邮箱、网址是否都已填写', 'error');
                if (ta) ta.value = savedText;
                VF.invalidate(form);
            });
        }

        var ct = (response.headers && response.headers.get) ? response.headers.get('content-type') || '' : '';
        if (ct.indexOf('json') !== -1) {
            return response.json().then(function(data) {
                var errMsg = data.message || data.error || data.msg || data.reason || '';
                if (!errMsg && (data.success === false || (data.code && data.code !== 0))) errMsg = '评论提交失败';
                if (errMsg) {
                    showToast(errMsg, 'error');
                    if (ta) ta.value = savedText;
                    VF.invalidate(form);
                } else {
                    _commentSuccess(ta, '');
                }
            });
        }

        return response.text().then(function(html) {
            var redirected = false;
            try {
                var respUrl = response.url || '';
                var actPath = _normalizeUrl(action);
                var respPath = _normalizeUrl(respUrl);
                redirected = respPath && actPath && respPath !== actPath;
            } catch(_e) {}

            if (redirected) {
                _commentSuccess(ta, response.url || '');
                return;
            }

            var isActionFallback = (action === location.href || action === location.pathname);
            var errMsg = _extractErrMsg(html);

            if (errMsg) {
                showToast(errMsg, 'error');
                if (ta) ta.value = savedText;
                VF.invalidate(form);
            } else if (isActionFallback) {
                /* action 是文章页 URL（fallback），无法通过 URL 判断，
                   但没检测到错误 → 大概率成功（Typecho 可能用了 meta refresh 等非标准重定向） */
                _commentSuccess(ta);
            } else if (document.getElementById('cmt-apply-modal')) {
                _commentSuccess(ta);
            } else {
                showToast('评论已提交，若未显示请刷新页面', 'success');
                if (ta) ta.value = '';
                setTimeout(function() {
                    if (typeof clearPageCache === 'function') clearPageCache(location.href);
                    location.reload();
                }, 2200);
            }
        });
    })
    .catch(function() {
        showToast('网络错误，请重试', 'error');
        if (ta) ta.value = savedText;
    })
    .finally(function() {
        if (btn) { btn.innerHTML = orig; btn.disabled = false; btn.style.minWidth = ''; }
        _commentSubmitting = false;
    });
}

function _commentSuccess(ta, targetUrl) {
    var applyModal = document.getElementById('cmt-apply-modal');
    if (applyModal) {
        showToast('友链申请已提交，审核通过后将展示在友链列表~', 'success');
        if (ta) ta.value = '';
        if (typeof window.closeApplyModal === 'function') window.closeApplyModal();
        return;
    }
    showToast('评论已提交，感谢您的留言！', 'success');
    if (ta) ta.value = '';
    var go = '';
    try {
        if (targetUrl && targetUrl.indexOf(location.origin) === 0) go = targetUrl;
    } catch (_e) {}
    setTimeout(function() {
        if (typeof clearPageCache === 'function') clearPageCache();
        cmtRefreshAfterSubmit(go || location.href);
    }, 600);
}

/**
 * 提交成功后原地刷新评论区，避免整页跳回顶部
 * 若重定向地址带 #comment-xxx，会切换到对应评论页并定位到新评论
 */
function cmtRefreshAfterSubmit(targetUrl) {
    var target = '', base = '', hash = '';
    try {
        target = (targetUrl || location.href);
        var u = new URL(target, location.href);
        base = u.href.split('#')[0];
        hash = u.hash || '';
    } catch (_e) {
        base = (location.href || '').split('#')[0];
    }

    function load(url) {
        var reqUrl = url + (url.indexOf('?') === -1 ? '?' : '&') + '_cmt=' + Date.now();
        return fetch(reqUrl, { credentials: 'same-origin', cache: 'no-store' }).then(function(r) {
            if (!r.ok) throw new Error('http ' + r.status);
            return r.text();
        }).then(function(html) {
            return new DOMParser().parseFromString(html, 'text/html');
        });
    }

    function apply(doc, url) {
        var fresh = doc.querySelector('.cmt-section');
        var old = document.querySelector('.cmt-section');
        if (!fresh || !old) throw new Error('no comment section');
        old.parentNode.replaceChild(document.importNode(fresh, true), old);

        var hit = hash ? doc.querySelector(hash) : null;
        try { history.replaceState(null, '', hit ? (url + hash) : url); } catch (_e) {}

        bindCommentForm();
        bindCommentExtras();

        /* 没有可定位的评论锚点时，定位到最新的那条评论，最差也停在评论区 */
        if (!hit) {
            requestAnimationFrame(function() {
                var feed = document.getElementById('feed');
                if (!feed) return;
                var latest = null, maxCoid = -1;
                Array.prototype.forEach.call(document.querySelectorAll('.cmt-item[data-coid]'), function(li) {
                    var c = parseInt(li.getAttribute('data-coid'), 10) || 0;
                    if (c > maxCoid) { maxCoid = c; latest = li; }
                });
                var cs = latest || document.getElementById('comments');
                if (!cs) return;
                var top = feed.scrollTop + cs.getBoundingClientRect().top - feed.getBoundingClientRect().top - 16;
                smoothScrollTo(feed, Math.max(0, top), 360);
            });
        }
    }

    load(base)
        .then(function(doc) {
            if (!hash || doc.querySelector(hash)) return apply(doc, base);

            /* 新评论可能在最后一页，取分页中最大页码再试一次 */
            var maxPage = 0, pageUrl = '';
            Array.prototype.forEach.call(doc.querySelectorAll('.page-navigator a[href*="comment-page-"]'), function(a) {
                var m = (a.getAttribute('href') || '').match(/comment-page-(\d+)/);
                if (m && +m[1] > maxPage) { maxPage = +m[1]; pageUrl = a.href; }
            });
            if (!pageUrl) return apply(doc, base);
            var url = pageUrl.split('#')[0];
            return load(url).then(function(doc2) { apply(doc2, url); });
        })
        .catch(function() {
            /* 兜底：刷新后尽量停在评论区 */
            try { sessionStorage.setItem('robes_cmt_anchor', '1'); } catch (_e) {}
            location.href = base || location.href;
        });
}

/* 兜底整页刷新后，恢复滚动到评论区 */
function cmtRestoreAnchor() {
    var flag = '';
    try { flag = sessionStorage.getItem('robes_cmt_anchor') || ''; } catch (_e) {}
    if (!flag) return;
    try { sessionStorage.removeItem('robes_cmt_anchor'); } catch (_e) {}
    requestAnimationFrame(function() {
        var feed = document.getElementById('feed');
        var cs = document.getElementById('comments');
        if (!feed || !cs) return;
        var top = feed.scrollTop + cs.getBoundingClientRect().top - feed.getBoundingClientRect().top - 16;
        smoothScrollTo(feed, Math.max(0, top), 320);
    });
}

function hoistApplyModal() {
    var m = document.getElementById('cmt-apply-modal');
    if (m && m.parentNode !== document.body) document.body.appendChild(m);
}

(function() {
    hoistApplyModal();
    function openApplyModal() {
        var m = document.getElementById('cmt-apply-modal');
        if (!m) return;
        m.classList.remove('closing');
        m.classList.add('active');
        m.setAttribute('aria-hidden', 'false');
        document.body.classList.add('cmt-modal-open');
        var first = m.querySelector('input[name="author"]') || m.querySelector('input, textarea');
        if (first) setTimeout(function() { try { first.focus(); } catch(_e) {} }, 120);
    }
    function closeApplyModal() {
        var m = document.getElementById('cmt-apply-modal');
        if (!m || !m.classList.contains('active')) return;
        m.classList.add('closing');
        setTimeout(function() {
            m.classList.remove('active', 'closing');
            m.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('cmt-modal-open');
        }, 190);
    }
    window.openApplyModal = openApplyModal;
    window.closeApplyModal = closeApplyModal;

    document.addEventListener('click', function(e) {
        if (e.target.closest && e.target.closest('[data-cmt-apply-open]')) {
            e.preventDefault();
            openApplyModal();
            return;
        }
        if (e.target.closest && e.target.closest('[data-cmt-apply-close]')) {
            e.preventDefault();
            closeApplyModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key !== 'Escape') return;
        var m = document.getElementById('cmt-apply-modal');
        if (m && m.classList.contains('active')) closeApplyModal();
    });
})();

function _normalizeUrl(url) {
    try {
        var u = new URL(url, location.origin);
        return u.pathname.replace(/\/+$/, '') || '/';
    } catch(_e) {
        return url.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    }
}

/**
 * 从 HTML 中提取错误信息（只在 Typecho 消息区域查找，
 * 避免正文内容中的"垃圾""禁止"等词导致误判）
 */
function _extractErrMsg(html) {
    try {
        var doc = new DOMParser().parseFromString(html, 'text/html');

        var msgEl = doc.querySelector('.typecho-message span')
            || doc.querySelector('.typecho-message')
            || doc.querySelector('.message')
            || doc.querySelector('[class*="error"]')
            || doc.querySelector('.typecho-notice')
            || doc.querySelector('.notice')
            || doc.querySelector('body > .container')
            || doc.querySelector('[role="alert"]');

        if (msgEl) {
            var msgText = msgEl.textContent.trim();
            if (msgText && msgText.length <= 120) {
                var lower = msgText.toLowerCase();
                var errKw = ['失败','错误','error','禁止','spam','垃圾','已发表过','过快',
                             'flood','重复','不能为空','评论已关闭','不允许','denied','blocked',
                             'invalid','missing','required','too many','limit','必须','请填写',
                             '不合法','已被注册','频繁','格式错误','未登录','不存在'];
                for (var i = 0; i < errKw.length; i++) {
                    if (lower.indexOf(errKw[i]) !== -1) return msgText;
                }
            }
        }

        /* Typecho 的 500 错误页固定为 <body><div class="container">真实原因</div>，
           这里不再做关键词白名单，直接取容器文本，避免把真实原因吞掉 */
        var cEl = doc.querySelector('body > div.container');
        if (cEl) {
            var cText = cEl.textContent.trim();
            if (cText && cText.length <= 200) return cText;
        }

        var titleEl = doc.querySelector('title');
        if (titleEl) {
            var t = titleEl.textContent.toLowerCase();
            if (t.indexOf('error') !== -1 || t.indexOf('错误') !== -1) return '评论提交失败，请重试';
        }
    } catch(_e) {}
    return '';
}

function bindArchiveTabs() {
    var tabs = document.getElementById('archTabs');
    var list = document.getElementById('archList');
    if (!tabs || !list) return;
    tabs.onclick = function(e) {
        var btn = e.target.closest('.pg-arch-tab');
        if (!btn) return;
        var year = btn.getAttribute('data-year');
        tabs.querySelectorAll('.pg-arch-tab').forEach(function(t) { t.classList.remove('active'); });
        btn.classList.add('active');
        list.querySelectorAll('.pg-arch-panel').forEach(function(p) {
            p.style.display = p.getAttribute('data-year') === year ? '' : 'none';
        });
        var panel = list.querySelector('.pg-arch-panel[data-year="' + year + '"]');
        if (panel) retriggerWaterfall(panel);
    };
}

function bindCommentValidity() {
    document.querySelectorAll('#comment-form input[name="url"], #comment-form textarea[name="text"]').forEach(function(el) {
        if (el.dataset.vmsgBound) return;
        el.dataset.vmsgBound = '1';
        var msg = el.name === 'url' ? '请填写网址（个人主页）' : '请输入评论内容';
        var sync = function() { el.setCustomValidity(el.value.trim() ? '' : msg); };
        el.addEventListener('input', sync);
        el.addEventListener('change', sync);
        sync();
    });
}

function bindCommentForm() {
    var replyBar = document.getElementById('cmt-reply-bar');
    var replyInfo = document.getElementById('cmt-reply-info');
    var cancelBtn = document.getElementById('cmt-cancel-btn');
    var parentInput = document.getElementById('comment-parent');
    var commentForm = document.getElementById('comment-form');

    bindCommentValidity();

    if (cancelBtn) {
        cancelBtn.onclick = function() {
            if (parentInput) parentInput.value = '';
            if (replyBar) replyBar.style.display = 'none';
            var ta = commentForm ? commentForm.querySelector('textarea') : null;
            if (ta) {
                if (ta.dataset.mentionPrefill && ta.value === ta.dataset.mentionPrefill) ta.value = '';
                delete ta.dataset.mentionPrefill;
                ta.placeholder = '说点什么吧…';
            }
        };
    }

    var emojiBtn = document.getElementById('cmt-emoji-btn');
    var emojiPanel = document.getElementById('cmt-emoji-panel');
    var EMOJI_GROUPS = [
        { name: '常用', list: '😀 😂 🤣 😊 😍 🥰 😘 😎 🤔 😅 😭 😤 👍 👏 🙏 ❤️ 🔥 🎉 💯 ✅ ⭐ 😆 😉 🙄 😴 🤗 🥳 😇 😋 😜 🤝 💪 ✨ 🥺 😅' },
        { name: '表情', list: '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😙 😋 😛 😜 🤪 😝 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮 😯 😲 😴 😌 😔 🤤 😪 😵 🤯' },
        { name: '手势', list: '👍 👎 👌 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐️ 🖖 👋 🤝 🙏 💪 🦾 👏 🙌 👐 🤲 👊 ✊ 🤛 🤜' },
        { name: '爱心', list: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ♥️ 💌' },
        { name: '动物', list: '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐔 🐧 🐦 🐤 🦄 🐝 🐛 🦋 🐌 🐞 🐢 🐍 🐬 🐳 🐟 🐠 🦈 🐊 🐅 🐆 🦓 🦍' },
        { name: '美食', list: '🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥒 🌽 🥕 🥔 🍞 🥐 🧀 🥚 🍳 🥞 🥓 🍔 🍟 🍕 🌭 🥪 🌮 🍜 🍝 🍣 🍱 🍰' },
        { name: '活动', list: '⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🏸 🥅 🏒 🥊 🥋 ⛳ 🎿 🏂 🏋️ 🤸 🎯 🎮 🕹️ 🎲 🎰 🎳 🎭 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🎷 🎺 🎸 🎻 🏆 🥇 🥈 🥉' },
        { name: '自然', list: '🌞 🌝 🌚 🌙 ⭐ 🌟 ✨ ⚡ 🔥 💥 ❄️ ⛄ 🌊 💧 🌈 ☀️ ⛅ ☁️ 🌤️ 🌧️ ⛈️ 🌨️ 🌪️ 🌫️ 🌸 🌺 🌻 🌹 🌷 🍀' },
        { name: '符号', list: '❤️ 💯 ✅ ❌ ⭕ ❗ ❓ ⚠️ ♻️ ✨ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 💠 🔔 🎵 🎶 ➕ ➖ ➗ ✖️ ✔️ ☑️ 🔘 ™️' }
    ];

    function insertEmoji(ch) {
        if (!commentForm || !ch) return;
        var ta = commentForm.querySelector('textarea');
        if (!ta) return;
        var s = ta.selectionStart, e = ta.selectionEnd;
        ta.value = ta.value.substring(0, s) + ch + ta.value.substring(e);
        ta.selectionStart = ta.selectionEnd = s + ch.length;
        ta.focus();
    }

    if (emojiPanel && !emojiPanel.dataset.built) {
        var tabsHtml = '', catsHtml = '';
        EMOJI_GROUPS.forEach(function(g, i) {
            tabsHtml += '<button type="button" class="cmt-emoji-tab' + (i === 0 ? ' active' : '') +
                '" data-idx="' + i + '">' + g.name + '</button>';
            catsHtml += '<div class="cmt-emoji-cat" data-idx="' + i + '"' + (i === 0 ? '' : ' hidden') + '>' +
                g.list.split(' ').map(function(em) {
                    return '<span class="cmt-emoji-item">' + em + '</span>';
                }).join('') + '</div>';
        });
        emojiPanel.innerHTML = '<div class="cmt-emoji-tabs">' + tabsHtml + '</div>' +
            '<div class="cmt-emoji-grid">' + catsHtml + '</div>';

        emojiPanel.addEventListener('click', function(ev) {
            var tab = ev.target.closest('.cmt-emoji-tab');
            if (tab) {
                var idx = tab.getAttribute('data-idx');
                emojiPanel.querySelectorAll('.cmt-emoji-tab').forEach(function(b) {
                    b.classList.toggle('active', b === tab);
                });
                emojiPanel.querySelectorAll('.cmt-emoji-cat').forEach(function(c) {
                    c.hidden = c.getAttribute('data-idx') !== idx;
                });
                var grid = emojiPanel.querySelector('.cmt-emoji-grid');
                if (grid) grid.scrollTop = 0;
                return;
            }
            var item = ev.target.closest('.cmt-emoji-item');
            if (item) {
                insertEmoji(item.textContent);
                closeEmojiPanel();
            }
        });
        emojiPanel.dataset.built = '1';
    }

    if (emojiBtn) {
        emojiBtn.onclick = function(e) {
            e.stopPropagation();
            if (!emojiPanel) return;
            if (emojiPanelIsOpen()) closeEmojiPanel();
            else openEmojiPanel();
        };
    }

    VF.attach(commentForm);
}

document.addEventListener('click', function(e) {
    var btn = e.target.closest('.cmt-reply-btn');
    if (!btn) return;
    e.preventDefault();
    var cid = btn.getAttribute('data-cid');
    var coid = btn.getAttribute('data-coid');
    var parentInput = document.getElementById('comment-parent');
    var replyBar = document.getElementById('cmt-reply-bar');
    var replyInfo = document.getElementById('cmt-reply-info');
    var commentForm = document.getElementById('comment-form');
    if (parentInput) parentInput.value = coid;
    var card = document.getElementById(cid);
    var nameEl = card ? card.querySelector('.cmt-name') : null;
    var name = nameEl ? nameEl.textContent.trim() : '';
    if (replyInfo) replyInfo.innerHTML = '回复 <strong>' + name + '</strong>';
    if (replyBar) replyBar.style.display = 'flex';
    var ta = commentForm ? commentForm.querySelector('textarea') : null;
    if (ta) {
        /* @ 提及：回复时自动带上被回复者昵称 */
        var at = name ? '@' + name + ' ' : '';
        if (at) {
            if (!ta.value.trim() || (ta.dataset.mentionPrefill && ta.value === ta.dataset.mentionPrefill)) {
                ta.value = at;
                ta.dataset.mentionPrefill = at;
            } else if (ta.value.indexOf('@' + name) === -1) {
                ta.value = ta.value.replace(/\s*$/, '') + (/\s$/.test(ta.value) ? '' : ' ') + at;
            }
        }
        ta.focus();
        ta.placeholder = '回复 ' + name + '…';
        try { ta.selectionStart = ta.selectionEnd = ta.value.length; } catch (_e) {}
    }
    if (commentForm) commentForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

/* 表情面板：展开/收起动画 + 上下翻转定位 */
var _emojiCloseTimer = null;
function _emojiPanelEl() { return document.getElementById('cmt-emoji-panel'); }
function emojiPanelIsOpen() {
    var p = _emojiPanelEl();
    return !!(p && p.style.display !== 'none');
}
function placeEmojiPanel() {
    var panel = _emojiPanelEl();
    if (!panel) return;
    panel.classList.remove('cmt-emoji-panel--down');
    var tb = document.querySelector('.topbar');
    var limit = tb ? tb.getBoundingClientRect().bottom + 8 : 96;
    if (panel.getBoundingClientRect().top < limit) {
        panel.classList.add('cmt-emoji-panel--down');
    }
}
function openEmojiPanel() {
    var panel = _emojiPanelEl();
    if (!panel) return;
    clearTimeout(_emojiCloseTimer);
    panel.classList.remove('cmt-emoji-panel--out', 'cmt-emoji-panel--in');
    panel.style.display = 'block';
    var grid = panel.querySelector('.cmt-emoji-grid');
    if (grid) grid.scrollTop = 0;
    placeEmojiPanel();
    /* 强制回流，确保动画每次都从头播放 */
    void panel.offsetWidth;
    panel.classList.add('cmt-emoji-panel--in');
}
function closeEmojiPanel() {
    var panel = _emojiPanelEl();
    if (!panel || panel.style.display === 'none') return;
    if (panel.classList.contains('cmt-emoji-panel--out')) return;
    clearTimeout(_emojiCloseTimer);
    panel.classList.remove('cmt-emoji-panel--in');
    panel.classList.add('cmt-emoji-panel--out');
    _emojiCloseTimer = setTimeout(function() {
        panel.style.display = 'none';
        panel.classList.remove('cmt-emoji-panel--out');
    }, 160);
}

document.addEventListener('click', function(e) {
    var panel = document.getElementById('cmt-emoji-panel');
    if (panel && panel.style.display !== 'none' && !e.target.closest('.cmt-emoji-panel') && !e.target.closest('.cmt-emoji-btn')) {
        closeEmojiPanel();
    }
});

function initTableWrap() {
    document.querySelectorAll('.article-content table').forEach(function(table) {
        if (table.parentNode.classList.contains('table-wrap')) return;
        var wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        table.parentNode.insertBefore(wrap, table);
        wrap.appendChild(table);
        var updateFade = function() {
            var max = wrap.scrollWidth - wrap.clientWidth;
            wrap.classList.toggle('fade-left', wrap.scrollLeft > 2);
            wrap.classList.toggle('fade-right', wrap.scrollLeft < max - 2);
        };
        updateFade();
        requestAnimationFrame(updateFade);
        wrap.addEventListener('scroll', updateFade, {passive: true});
    });
    if (!window.__tableFadeBound) {
        window.__tableFadeBound = true;
        window.addEventListener('resize', function() {
            document.querySelectorAll('.table-wrap').forEach(function(w) {
                var max = w.scrollWidth - w.clientWidth;
                w.classList.toggle('fade-left', w.scrollLeft > 2);
                w.classList.toggle('fade-right', w.scrollLeft < max - 2);
            });
        });
    }
}

function initSearchHighlight() {
    var params = new URLSearchParams(location.search);
    var keyword = params.get('s');
    if (!keyword || keyword.length < 2) return;
    var content = document.querySelector('.content-scroll');
    if (!content) return;
    var walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var re = new RegExp('(' + keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    nodes.forEach(function(node) {
        if (!node.nodeValue.trim() || node.parentNode.closest('.search-highlight')) return;
        if (!re.test(node.nodeValue)) return;
        var span = document.createElement('span');
        span.innerHTML = node.nodeValue.replace(re, '<span class="search-highlight">$1</span>');
        node.parentNode.replaceChild(span, node);
    });
}

function initCodeCopy() {
    document.querySelectorAll('.article-content pre').forEach(function(pre) {
        if (pre.querySelector('.code-copy-btn')) return;
        var btn = document.createElement('button');
        btn.className = 'code-copy-btn';
        btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
        btn.title = '复制代码';
        btn.addEventListener('click', function() {
            var code = pre.querySelector('code');
            var text = code ? code.textContent : pre.textContent;
            navigator.clipboard.writeText(text).then(function() {
                btn.innerHTML = '<i class="fa-solid fa-check"></i>';
                btn.classList.add('copied');
                setTimeout(function() {
                    btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
                    btn.classList.remove('copied');
                }, 1500);
            }).catch(function() {
                var ta = document.createElement('textarea');
                ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
                document.body.appendChild(ta); ta.select();
                try { document.execCommand('copy');
                    btn.innerHTML = '<i class="fa-solid fa-check"></i>'; btn.classList.add('copied');
                    setTimeout(function() { btn.innerHTML = '<i class="fa-regular fa-copy"></i>'; btn.classList.remove('copied'); }, 1500);
                } catch(e) {}
                document.body.removeChild(ta);
            });
        });
        pre.style.position = 'relative';
        pre.appendChild(btn);
    });
}


function bindLike() {
    var btn = document.getElementById('likeBtn');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    if (btn.dataset.liked === '1') btn.classList.add('liked');
    btn.addEventListener('click', function() {
        var cid = btn.dataset.cid;
        var isLiked = btn.classList.contains('liked');
        var action = isLiked ? 'undo' : 'do';
        btn.style.pointerEvents = 'none';
        fetch(location.href, {
            method: 'POST',
            headers: {'Content-Type':'application/x-www-form-urlencoded'},
            body: 'likeup=' + cid + '&action=' + action
        })
        .then(function(r) { return r.text(); })
        .then(function(text) {
            var likes;
            try { likes = JSON.parse(text).likes; } catch(e) { likes = parseInt(text); }
            var countEl = btn.querySelector('.like-count');
            if (countEl) countEl.textContent = likes;
            if (action === 'do') {
                btn.classList.add('liked');
                btn.querySelector('i').className = 'fa-solid fa-heart';
                btn.querySelector('.like-text').textContent = '\u5df2\u559c\u6b22';
                btn.classList.add('animating');
                var fh = document.createElement('i');
                fh.className = 'fa-solid fa-heart like-float-heart';
                btn.appendChild(fh);
                setTimeout(function() { btn.classList.remove('animating'); fh.remove(); }, 800);
                showToast('\u70b9\u8d5e\u6210\u529f \u2764\ufe0f', 'success');
            } else {
                btn.classList.remove('liked');
                btn.querySelector('i').className = 'fa-regular fa-heart';
                btn.querySelector('.like-text').textContent = '\u559c\u6b22\u8fd9\u7bc7\u6587\u7ae0';
                showToast('\u5df2\u53d6\u6d88\u70b9\u8d5e', 'success');
            }
        })
        .catch(function() { showToast('\u70b9\u8d5e\u5931\u8d25', 'error'); })
        .finally(function() { btn.style.pointerEvents = ''; });
    });
}

function bindIndexLike() {
    document.querySelectorAll('.like-action:not([data-bound])').forEach(function(btn) {
        btn.dataset.bound = '1';
        btn.addEventListener('click', function() {
            var cid = btn.dataset.cid;
            if (!cid) return;
            var countEl = btn.querySelector('span');
            var iconEl = btn.querySelector('i');
            var isLiked = btn.classList.contains('liked');
            var action = isLiked ? 'undo' : 'do';
            btn.style.pointerEvents = 'none';
            fetch(location.href, {
                method: 'POST',
                headers: {'Content-Type':'application/x-www-form-urlencoded'},
                body: 'likeup=' + cid + '&action=' + action
            })
            .then(function(r) { return r.text(); })
            .then(function(text) {
                var likes;
                try { likes = JSON.parse(text).likes; } catch(e) { likes = parseInt(text); }
                if (countEl) countEl.textContent = likes;
                if (action === 'do') {
                    btn.classList.add('liked');
                    if (iconEl) iconEl.className = 'fa-solid fa-thumbs-up';
                    showToast('\u70b9\u8d5e\u6210\u529f', 'success');
                } else {
                    btn.classList.remove('liked');
                    if (iconEl) iconEl.className = 'fa-regular fa-thumbs-up';
                    showToast('\u5df2\u53d6\u6d88\u70b9\u8d5e', 'success');
                }
            })
            .catch(function() { showToast('\u70b9\u8d5e\u5931\u8d25', 'error'); })
            .finally(function() { btn.style.pointerEvents = ''; });
        });
    });
}
function initTOC() {
  var content = document.querySelector('.article-content');
  var tocWrap = document.getElementById('articleTOC');
  var inlineBtn = document.getElementById('tocInlineBtn');
  if (!content || !tocWrap) return;
  var headings = content.querySelectorAll('h2, h3');
  if (headings.length < 2) { if (inlineBtn) inlineBtn.style.display = 'none'; return; }
  if (inlineBtn) inlineBtn.style.display = '';

  var list = document.createElement('div');
  list.className = 'toc-list';
  headings.forEach(function(h, i) {
    if (!h.id) h.id = 'toc-' + i;
    var item = document.createElement('a');
    item.className = 'toc-item toc-' + h.tagName.toLowerCase();
    item.href = '#' + h.id;
    item.textContent = h.textContent;
    item.addEventListener('click', function(e) {
      e.preventDefault();
      var feedEl = document.getElementById('feed');
      if (feedEl) {
        var target = feedEl.scrollTop + h.getBoundingClientRect().top - feedEl.getBoundingClientRect().top - 24;
        smoothScrollTo(feedEl, Math.max(0, target), 400);
      } else {
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    list.appendChild(item);
  });
  tocWrap.appendChild(list);

  if (inlineBtn) {
    inlineBtn.addEventListener('click', function() {
      var isOpen = tocWrap.classList.toggle('open');
      inlineBtn.classList.toggle('active', isOpen);
      inlineBtn.title = isOpen ? '收起目录' : '展开目录';
    });
  }

  var feed = document.getElementById('feed');
  if (!feed) return;
  var items = list.querySelectorAll('.toc-item');
  var ticking = false;
  feed.addEventListener('scroll', function() {
    if (ticking || feed.__animating) return;
    ticking = true;
    requestAnimationFrame(function() {
      var current = '';
      headings.forEach(function(h) {
        var rect = h.getBoundingClientRect();
        if (rect.top <= 120) current = h.id;
      });
      items.forEach(function(item) {
        item.classList.toggle('active', item.getAttribute('href') === '#' + current);
      });
      ticking = false;
    });
  });
}

function initScrollAutoHide() {
  var feed = document.getElementById('feed');
  if (!feed) return;
  var scrollTimer = null;
  feed.addEventListener('scroll', function() {
    feed.classList.add('sb-active');
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function() {
      feed.classList.remove('sb-active');
    }, 800);
  });
}

var WATERFALL_SELECTORS = [
  '.post-card', '.post-card-simple', '.friend-feed-card',
  '.cmt-item', '.cmt-card', '.photo-item',
  '.link-card', '.album-card', '.pg-arch-row', '.pg-lb-item',
  '.abt-head', '.abt-stats', '.abt-sec', '.abt-cta'
].join(',');

function initWaterfall() {
  var cards = document.querySelectorAll(WATERFALL_SELECTORS);
  if (!cards.length) return;
  if (typeof IntersectionObserver !== 'undefined') {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var card = entry.target;
          if (!card.classList.contains('card-visible')) {
            var parent = card.parentElement;
            var siblings = parent ? Array.from(parent.querySelectorAll(WATERFALL_SELECTORS + ':not(.card-visible)')) : [card];
            var idx = siblings.indexOf(card);
            card.style.animationDelay = (idx * 0.04) + 's';
            card.classList.add('card-visible');
          }
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.05 });
    cards.forEach(function(card) { observer.observe(card); });
  } else {
    cards.forEach(function(card) { card.classList.add('card-visible'); });
  }
}

function retriggerWaterfall(container) {
  var cards = container.querySelectorAll(WATERFALL_SELECTORS);
  cards.forEach(function(card, i) {
    card.classList.remove('card-visible');
    void card.offsetWidth;
    card.style.animationDelay = (i * 0.04) + 's';
    card.classList.add('card-visible');
  });
}

var _linkCheckCache = {};  
var _linkCheckTTL = 3600000; 
var _linkCheckKey = 'robes_link_check_v2'; 

function _loadLinkCache() {
  try {
    var raw = localStorage.getItem(_linkCheckKey);
    if (raw) {
      var data = JSON.parse(raw);
      var now = Date.now();
      var valid = {};
      for (var url in data) {
        if (data[url] && data[url].ts && (now - data[url].ts) < _linkCheckTTL) {
          valid[url] = data[url];
        }
      }
      _linkCheckCache = valid;
      _saveLinkCache(); 
    }
  } catch(_e) {}
}

function _saveLinkCache() {
  try {
    localStorage.setItem(_linkCheckKey, JSON.stringify(_linkCheckCache));
  } catch(_e) {}
}

_loadLinkCache();

function initLinkCheck() {
  if (typeof ROBES !== 'undefined' && !ROBES.enableLinkCheck) {
    document.querySelectorAll('.link-status').forEach(function(dot) {
      dot.style.display = 'none';
    });
    return;
  }
  var cards = document.querySelectorAll('.link-card[data-url]');
  if (!cards.length) return;

  var pending = [];
  var now = Date.now();

  cards.forEach(function(card) {
    var url = card.getAttribute('data-url');
    var dot = card.querySelector('.link-status');
    if (!url || !dot) return;

    var cached = _linkCheckCache[url];
    if (cached && cached.ts && (now - cached.ts) < _linkCheckTTL) {
      _applyResult(dot, cached.status);
      return;
    }
    if (card.dataset.checking === '1') return;
    card.dataset.checking = '1';
    dot.className = 'link-status checking';
    dot.title = '检测中…';
    dot.textContent = '检测中';
    pending.push({ card: card, url: url, dot: dot });
  });

  if (!pending.length) return;
  _serverCheck(pending);
}

function _applyResult(dot, result) {
  if (result === 'ok') {
    dot.className = 'link-status online';
    dot.title = '正常';
    dot.textContent = '在线';
  } else if (result === 'unknown') {
    dot.className = 'link-status unknown';
    dot.title = '检测超时';
    dot.textContent = '未知';
  } else {
    dot.className = 'link-status offline';
    dot.title = '无法访问';
    dot.textContent = '离线';
  }
}

function _markResult(url, status) {
  _linkCheckCache[url] = { status: status, ts: Date.now() };
  _saveLinkCache();
}

function _serverCheck(pending) {
  var apiUrl = (typeof ROBES !== 'undefined' && ROBES.themeUrl ? ROBES.themeUrl : '/usr/themes/robes/') + 'extras/api-link-check.php';

  for (var i = 0; i < pending.length; i += 8) {
    _serverCheckChunk(pending.slice(i, i + 8), apiUrl);
  }
}

function _serverCheckChunk(pending, apiUrl) {
  var urls = pending.map(function(p) { return p.url; });

  fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: urls.map(function(u) { return 'urls[]=' + encodeURIComponent(u); }).join('&')
  })
  .then(function(r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  })
  .then(function(data) {
    pending.forEach(function(p) {
      var r = data[p.url];
      if (!r) { _applyResult(p.dot, 'unknown'); p.card.dataset.checking = '0'; return; }
      var status = r.ok ? 'ok' : 'fail';
      _markResult(p.url, status);
      _applyResult(p.dot, status);
      p.card.dataset.checking = '0';
    });
  })
  .catch(function() {
    pending.forEach(function(p) {
      _applyResult(p.dot, 'unknown');
      p.card.dataset.checking = '0';
    });
  });
}

// ── Mermaid 按需加载 + 渲染（PJAX 兼容） ──
var _mermaidLoading = null;   // Promise，防止重复加载
var _mermaidReady = false;

function _loadMermaid() {
    if (_mermaidReady || (typeof mermaid !== 'undefined' && window.mermaid)) {
        _mermaidReady = true;
        return Promise.resolve();
    }
    if (_mermaidLoading) return _mermaidLoading;

    _mermaidLoading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'https://s4.zstatic.net/ajax/libs/mermaid/10.9.1/mermaid.min.js';
        s.onload = function () {
            if (window.mermaid) {
                mermaid.initialize({
                    startOnLoad: false,
                    theme: (typeof ROBES !== 'undefined' && ROBES.mermaidTheme) ? ROBES.mermaidTheme : 'default'
                });
                _mermaidReady = true;
                resolve();
            } else {
                reject(new Error('mermaid not found'));
            }
        };
        s.onerror = function () { reject(new Error('mermaid script load failed')); };
        document.head.appendChild(s);
    });
    // 失败后清空缓存，允许下次（例如 PJAX 进入新页面）重试
    _mermaidLoading.catch(function () { _mermaidLoading = null; });
    return _mermaidLoading;
}

function renderMermaid() {
    // 没有 Mermaid 相关内容就直接跳过，不加载脚本
    var hasMermaid = document.querySelector('.mermaid, .article-content pre code.language-mermaid, .article-content pre code.mermaid');
    if (!hasMermaid) return;

    _loadMermaid().then(function () {
        // 1) 把 pre > code.language-mermaid 转成 div.mermaid
        document.querySelectorAll('.article-content pre code.language-mermaid, .article-content pre code.mermaid').forEach(function (code) {
            var pre = code.parentElement;
            if (pre && pre.tagName === 'PRE' && pre.dataset.mermaidDone !== '1') {
                pre.dataset.mermaidDone = '1';
                var div = document.createElement('div');
                div.className = 'mermaid';
                div.textContent = code.textContent.trim();
                pre.replaceWith(div);
            }
        });

        // 2) 收集所有待渲染节点：已有 .mermaid，以及被高亮包过/类名残留的 mermaid 块
        var pending = [];
        document.querySelectorAll('.mermaid').forEach(function (el) {
            if (!el.querySelector('svg')) pending.push(el);
        });
        // MarkdownParse 若直接把源码放进 pre 而没有 .mermaid 类，做一次兜底识别
        document.querySelectorAll('.article-content pre').forEach(function (pre) {
            if (pre.dataset.mermaidDone === '1' || pre.querySelector('svg')) return;
            var txt = (pre.textContent || '').trim();
            if (!/^(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|stateDiagram-v2|erDiagram|journey|gantt|pie|mindmap|timeline|gitGraph|block-beta|quadrantChart)\b/.test(txt)) return;
            pre.dataset.mermaidDone = '1';
            var div = document.createElement('div');
            div.className = 'mermaid';
            div.textContent = txt;
            pre.replaceWith(div);
            pending.push(div);
        });

        if (!pending.length) return;

        try {
            var ret = mermaid.run({ nodes: pending });
            if (ret && ret.catch) {
                ret.catch(function (err) {
                    _mermaidFail(pending, err);
                });
            }
        } catch (e) {
            if (typeof mermaid.init === 'function') {
                try { mermaid.init(undefined, pending); } catch (e2) { _mermaidFail(pending, e2); }
            } else {
                _mermaidFail(pending, e);
            }
        }
    }).catch(function (err) {
        // 脚本加载失败（CDN 不通/被墙）：把源码显示出来，避免用户以为内容丢了
        _mermaidFail(
            Array.prototype.slice.call(document.querySelectorAll('.mermaid')),
            err
        );
    });
}

/** Mermaid 渲染失败时降级：显示提示 + 原始源码，便于排查 */
function _mermaidFail(nodes, err) {
    var msg = (err && err.message) ? err.message : String(err || 'unknown');
    (nodes || []).forEach(function (el) {
        if (el.dataset.mermaidFailed === '1') return;
        el.dataset.mermaidFailed = '1';
        var src = el.textContent;
        el.innerHTML = '';
        el.className = 'mermaid mermaid-fallback';
        var tip = document.createElement('div');
        tip.className = 'mermaid-fallback-tip';
        tip.textContent = '图表渲染失败：' + msg;
        var pre = document.createElement('pre');
        pre.textContent = src;
        el.appendChild(tip);
        el.appendChild(pre);
    });
    if (window.console && console.warn) console.warn('[mermaid] render failed:', err);
}

function initCodeHighlight() {
    // 过滤掉 Mermaid 代码块：类名排除 + 文本内容兜底
    var pres = Array.prototype.filter.call(
        document.querySelectorAll('.article-content pre code:not(.hljs)'),
        function(code) {
            if (code.classList.contains('language-mermaid') || code.classList.contains('mermaid')) return false;
            return !/^\s*(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|journey|gantt|pie|mindmap|timeline)\b/.test(code.textContent);
        }
    );
    if (!pres.length) return;
    if (typeof hljs === 'undefined') {
        var script = document.createElement('script');
        script.src = 'https://s4.zstatic.net/ajax/libs/highlight.js/11.9.0/highlight.min.js';
        script.onload = function() {
            pres.forEach(function(block) { hljs.highlightElement(block); });
        };
        document.head.appendChild(script);
    } else {
        pres.forEach(function(block) { hljs.highlightElement(block); });
    }
}

function initLazyLoad() {
    document.querySelectorAll('.article-content img:not([loading])').forEach(function(img) {
        img.setAttribute('loading', 'lazy');
    });
}

function initImgLoading() {
    var imgs = document.querySelectorAll('.post-cover img, .album-cover img, .friend-feed-avatar img, .link-avatar img, .img-cell img, .photo-item img, .article-content img, .sticky-img img');
    if (!imgs.length) return;
    imgs.forEach(function(img) {
        if (img.getAttribute('data-img-observed')) return;
        img.setAttribute('data-img-observed', '1');
        if (img.complete && img.naturalWidth > 0) {
            img.classList.add('loaded');
            return;
        }
        var wrap = img.closest('.post-cover, .album-cover, .friend-feed-avatar, .link-avatar, .img-cell, .photo-item, .sticky-img');
        if (!wrap && img.closest('.article-content')) {
            wrap = document.createElement('span');
            wrap.className = 'img-shimmer-wrap';
            img.parentNode.insertBefore(wrap, img);
            wrap.appendChild(img);
        }
        if (wrap) wrap.classList.add('img-loading');
        img.classList.add('img-fade');
        var reveal = function() {
            img.classList.add('loaded');
            if (wrap) wrap.classList.remove('img-loading');
            img.classList.remove('img-fade');
        };
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', reveal, { once: true });
    });
}

function bindLinksTabs() {
    var tabs = document.querySelectorAll('#linksCategoryTabs .links-cat-tab');
    if (!tabs.length) return;
    var groups = document.querySelectorAll('.links-category-group');
    tabs.forEach(function(tab) {
        if (tab.dataset.bound) return;
        tab.dataset.bound = '1';
        tab.addEventListener('click', function() {
            var cat = this.getAttribute('data-category');
            tabs.forEach(function(t) { t.classList.remove('active'); });
            this.classList.add('active');
            groups.forEach(function(g) {
                g.style.display = (g.getAttribute('data-category') === cat) ? '' : 'none';
            });
            var activeGroup = document.querySelector('.links-category-group[data-category="' + cat + '"]');
            if (activeGroup) retriggerWaterfall(activeGroup);
            initLinkCheck();
        });
    });
}

function syncEditBtn() {
    var btn = document.getElementById('editPostBtn');
    if (!btn) return;
    var url = document.body.getAttribute('data-edit-url');
    if (url) { btn.href = url; btn.style.display = ''; }
    else { btn.style.display = 'none'; }
}

function cmtGetCookie(name) {
    try {
        var m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
        return m ? decodeURIComponent(m[1]) : '';
    } catch (_e) { return ''; }
}

function cmtCopyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); resolve(); } catch (e) { reject(e); }
        document.body.removeChild(ta);
    });
}

function cmtHighlightMentions(root) {
    var skip = /^(A|CODE|PRE|SCRIPT|STYLE|TEXTAREA)$/;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function(node) {
            var p = node.parentNode;
            if (!p || skip.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
            if (node.nodeValue.indexOf('@') === -1) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function(node) {
        var text = node.nodeValue;
        var re = /@([\u4e00-\u9fa5A-Za-z0-9_.\-]{1,20})/g;
        var frag = document.createDocumentFragment();
        var last = 0, m, hit = false;
        while ((m = re.exec(text))) {
            hit = true;
            if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
            var span = document.createElement('span');
            span.className = 'cmt-mention';
            span.setAttribute('data-name', m[1]);
            span.textContent = m[0];
            frag.appendChild(span);
            last = m.index + m[0].length;
        }
        if (!hit) return;
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
    });
}

function cmtFlashHash() {
    var hash = location.hash;
    if (!/^#comment-\d+$/.test(hash)) return;
    var card = document.getElementById(hash.slice(1));
    if (!card) return;
    var li = card.closest('li.cmt-item') || card;
    li.classList.add('cmt-flash');
    try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_e) {}
    setTimeout(function() { li.classList.remove('cmt-flash'); }, 2600);
}

function cmtInitCollapse() {
    var LIMIT = 280;
    document.querySelectorAll('.cmt-text:not([data-collapse])').forEach(function(el) {
        el.dataset.collapse = '1';
        var build = function() {
            if (el.dataset.collapseReady || el.classList.contains('cmt-collapsed')) return;
            if (el.scrollHeight <= LIMIT + 24) return;
            el.dataset.collapseReady = '1';
            el.classList.add('cmt-collapsed');
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cmt-expand-btn';
            btn.innerHTML = '<span>展开全文</span><i class="fa-solid fa-arrow-down"></i>';
            btn.addEventListener('click', function() {
                var collapsed = el.classList.toggle('cmt-collapsed');
                btn.querySelector('span').textContent = collapsed ? '展开全文' : '收起';
                btn.querySelector('i').className = collapsed ? 'fa-solid fa-arrow-down' : 'fa-solid fa-arrow-up';
            });
            el.parentNode.insertBefore(btn, el.nextSibling);
        };
        requestAnimationFrame(build);
        el.querySelectorAll('img').forEach(function(img) {
            if (!img.complete) img.addEventListener('load', build, { once: true });
        });
    });
}

function bindCommentExtras() {
    document.querySelectorAll('.cmt-like-btn:not([data-bound])').forEach(function(btn) {
        btn.dataset.bound = '1';
        var coid = btn.getAttribute('data-coid');
        var countEl = btn.querySelector('.cmt-like-count');
        if (cmtGetCookie('cmt_like_' + coid)) btn.classList.add('liked');
        btn.addEventListener('click', function() {
            var liked = btn.classList.contains('liked');
            var action = liked ? 'undo' : 'do';
            btn.style.pointerEvents = 'none';
            fetch(location.href, {
                method: 'POST',
                headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                body: 'cmtup=' + encodeURIComponent(coid) + '&action=' + action
            })
            .then(function(r) { return r.json(); })
            .then(function(res) {
                if (!res || !res.ok) {
                    showToast((res && res.message) || '操作失败，请稍后再试', 'error');
                    return;
                }
                if (countEl) countEl.textContent = res.likes > 0 ? res.likes : '';
                btn.classList.toggle('liked', !!res.liked);
                showToast(res.liked ? '点赞成功 ❤️' : '已取消点赞', 'success');
            })
            .catch(function() { showToast('点赞失败，请稍后再试', 'error'); })
            .finally(function() { btn.style.pointerEvents = ''; });
        });
    });

    document.querySelectorAll('.cmt-floor:not([data-bound])').forEach(function(btn) {
        btn.dataset.bound = '1';
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            var cid = btn.getAttribute('data-cid');
            if (!cid) return;
            var url = location.origin + location.pathname + location.search + '#' + cid;
            cmtCopyText(url).then(function() {
                showToast('评论链接已复制', 'success');
            }, function() {
                showToast('复制失败，请手动复制地址栏链接', 'error');
            });
        });
    });

    document.querySelectorAll('.cmt-text:not([data-mention-bound])').forEach(function(el) {
        el.dataset.mentionBound = '1';
        cmtHighlightMentions(el);
    });

    cmtInitCollapse();
    cmtFlashHash();
    if (typeof initWaterfall === 'function') initWaterfall();
    if (typeof window.robesInitCommentDel === 'function') window.robesInitCommentDel();
}

document.addEventListener('click', function(e) {
    var m = e.target.closest ? e.target.closest('.cmt-mention') : null;
    if (!m) return;
    var form = document.getElementById('comment-form');
    var ta = form ? form.querySelector('textarea') : null;
    if (!ta) return;
    e.preventDefault();
    var name = m.getAttribute('data-name') || '';
    if (!name) return;
    var at = '@' + name + ' ';
    if (ta.value.indexOf('@' + name) === -1) {
        var s = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.substring(0, s) + at + ta.value.substring(en);
        ta.selectionStart = ta.selectionEnd = s + at.length;
    }
    ta.focus();
});

/* ---------- 交互细节：PJAX 进度条 / 图片渐显 ---------- */
function _pjaxBar(on) {
    var bar = document.querySelector('.pjax-bar');
    if (!bar) {
        bar = document.createElement('div');
        bar.className = 'pjax-bar';
        document.body.appendChild(bar);
    }
    if (on) {
        bar.classList.remove('done');
        bar.classList.add('active');
    } else {
        bar.classList.remove('active');
        bar.classList.add('done');
        setTimeout(function() { bar.classList.remove('done'); }, 260);
    }
}

/* 网易云音乐卡片：点击后才加载播放器，避免每篇文章都预载 iframe */
function initPostMusic() {
    var cards = document.querySelectorAll('.post-music[data-player]');
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (card.dataset.musicBound === '1') continue;
        card.dataset.musicBound = '1';
        card.addEventListener('click', function (e) {
            var btn = e.target.closest ? e.target.closest('.post-music-play') : null;
            if (!btn || btn.classList.contains('is-playing')) return;
            var box = this.querySelector('.post-music-player');
            if (!box || box.dataset.loaded === '1') return;
            box.dataset.loaded = '1';
            var f = document.createElement('iframe');
            f.src = this.getAttribute('data-player');
            f.setAttribute('frameborder', '0');
            f.setAttribute('scrolling', 'no');
            f.setAttribute('allow', 'autoplay');
            box.appendChild(f);
            btn.classList.add('is-playing');
            box.classList.add('active');
        });
    }
}

// ── 外部链接补 target（配合 MarkdownParse 的 rel 标记） ──
function initLinkTarget() {
    var content = document.querySelector('.article-content');
    if (!content) return;
    content.querySelectorAll('a[rel~="noopener"]').forEach(function(a) {
        if (a.target === '_blank') return;
        a.setAttribute('target', '_blank');
    });
}

function rebindAll() {
    initTheme(); initSectionToggle(); initHitokoto(); initHero(); bindLike(); bindIndexLike(); bindSidebarAutoClose(); bindSortTabs(); bindCommentForm(); bindCommentExtras(); bindArchiveTabs(); bindLightbox(); initCodeCopy(); initCodeHighlight(); initTableWrap(); initSearchHighlight(); initLinkCheck(); initWaterfall(); initTOC(); initLazyLoad(); initImgLoading(); bindLinksTabs(); syncEditBtn(); initScrollAutoHide(); bindSiteInfo(); initPostMusic(); initLinkTarget(); renderMermaid();
    var tagsEl = document.getElementById('articleTags');
    if (tagsEl && !tagsEl.querySelector('a')) tagsEl.style.display = 'none';
    var se = document.getElementById('feed');
    if (se) {
        if (!se.dataset.scrollBound) { se.dataset.scrollBound = '1'; se.addEventListener('scroll', updateScrollUI, {passive: true}); }
        updateScrollUI();
    }
    var cb = document.getElementById('sidebarCloseBtn');
    if (cb) cb.addEventListener('click', closeSidebar);
    bindMobileMenuBtn();
    bindMobileTabbarMore();
    syncMobileTabbar();
    hoistApplyModal();
}

(function() {
    var scrollEl = document.getElementById('feed');
    if (scrollEl) {
        if (!scrollEl.dataset.scrollBound) { scrollEl.dataset.scrollBound = '1'; scrollEl.addEventListener('scroll', updateScrollUI, {passive: true}); }
        updateScrollUI();
    }
    var scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) scrollTopBtn.addEventListener('click', function() {
        var el = document.getElementById('feed');
        if (!el) return;
        if (el.scrollHeight - el.clientHeight <= 10) return;
        if (el.scrollTop < 50) smoothScrollTo(el, el.scrollHeight);
        else smoothScrollTo(el, 0);
    });
    var hamburgerBtn = document.getElementById('hamburgerBtn');
    if (hamburgerBtn) hamburgerBtn.addEventListener('click', function() { var sb = document.querySelector('.sidebar'); (sb && sb.classList.contains('open')) ? closeSidebar() : openSidebar(); });
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);
    var sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    bindMobileMenuBtn();
    bindSiteInfo();
    bindMobileTabbarMore();

    bindSidebarAutoClose(); bindSortTabs(); bindCommentForm(); bindCommentExtras(); bindArchiveTabs(); bindIndexLike(); bindLightbox(); initCodeCopy(); initCodeHighlight(); initTableWrap(); initLinkCheck(); initWaterfall(); initTOC(); bindLinksTabs(); syncEditBtn(); initImgLoading(); initScrollAutoHide(); initPostMusic(); initLinkTarget(); renderMermaid();
    initTheme(); initSectionToggle(); initHitokoto(); initHero();
    cmtRestoreAnchor();
    var tagsEl = document.getElementById('articleTags');
    if (tagsEl && !tagsEl.querySelector('a')) tagsEl.style.display = 'none';

    if (!ROBES.enablePJAX) return;
    var container = document.querySelector('.main-body');
    if (!container) return;
    var isPjax = false, cache = {};
    window.clearPageCache = function(url) {
        if (url) { delete cache[url]; }
        else { cache = {}; }
    };

    function isPjaxLink(a) {
        if (!a || !a.href || a.target === '_blank') return false;
        if (a.href.indexOf(location.origin) !== 0) return false;
        if (a.href.indexOf('#') !== -1 && a.pathname === location.pathname) return false;
        if (a.classList.contains('no-pjax')) return false;
        return true;
    }

    loadPage = function(url, push) {
        if (isPjax) return;
        isPjax = true;
        _pjaxBar(true);
        var loading = document.getElementById('pjaxLoading');
        if (loading) loading.classList.add('active');

        function render(html) {
            var doc = new DOMParser().parseFromString(html, 'text/html');
            var nc = doc.querySelector('.main-body');
            var nt = doc.querySelector('title');
            var nb = doc.querySelector('body');
            if (nc) {
                container.innerHTML = nc.innerHTML;
                container.classList.remove('pjax-in');
                void container.offsetWidth;
                container.classList.add('pjax-in');
                setTimeout(function() { container.classList.remove('pjax-in'); }, 340);
                if (nt) document.title = nt.textContent;
                if (nb) {
                    document.body.dataset.page = nb.dataset.page || 'inner';
                    if (nb.dataset.editUrl) document.body.dataset.editUrl = nb.dataset.editUrl;
                    else delete document.body.dataset.editUrl;
                }
                if (push) history.pushState(null, '', url);
                rebindAll();
                syncMobileTabbar();
                var feed = document.getElementById('feed');
                if (feed) {
                    var hash = '';
                    try { hash = new URL(url, location.href).hash; } catch (_e) { hash = location.hash; }
                    if (hash === '#comments') {
                        /* 评论翻页：停留在评论区，不回到页面顶部 */
                        var cs = document.getElementById('comments');
                        if (cs) {
                            requestAnimationFrame(function() {
                                feed.scrollTop = feed.scrollTop + cs.getBoundingClientRect().top - feed.getBoundingClientRect().top - 16;
                            });
                        }
                    } else if (!/^#comment-\d+$/.test(hash)) {
                        feed.scrollTop = 0;
                    }
                }
            } else {
                window.location.href = url;
            }
            if (loading) loading.classList.remove('active');
            _pjaxBar(false);
            isPjax = false;
        }

        if (cache[url]) { render(cache[url]); }
        else {
            fetch(url).then(function(r) { return r.text(); }).then(function(html) { cache[url] = html; render(html); })
                .catch(function() {
            isPjax = false;
            if (loading) loading.classList.remove('active');
            _pjaxBar(false);
            window.location.href = url;
        });
        }
    };

    var prefetchTimer;
    document.addEventListener('mouseover', function(e) {
        var a = e.target.closest('a');
        if (!a || !isPjaxLink(a) || cache[a.href]) return;
        clearTimeout(prefetchTimer);
        prefetchTimer = setTimeout(function() { if(cache[a.href])return; fetch(a.href).then(function(r) { return r.text(); }).then(function(h) { cache[a.href] = h; }).catch(function(){}); }, 80);
    });

    document.addEventListener('click', function(e) {
        var a = e.target.closest('a');
        if (!a || !isPjaxLink(a)) return;
        e.preventDefault();
        if (a.href === location.href) return;
        loadPage(a.href, true);
    });

    var guardUrl = null;
    if (document.body.dataset.page === 'inner') {
        var ref = document.referrer || '';
        if (ref === '' || ref.indexOf(location.origin) !== 0) {
            guardUrl = location.href;
            history.pushState({ robesBackGuard: 1 }, '', location.href);
        }
    }

    window.addEventListener('popstate', function() {
        if (guardUrl && location.href === guardUrl) {
            var home = '/';
            try {
                home = new URL((window.ROBES && ROBES.homeUrl) || '/', location.href).pathname || '/';
            } catch (err) { home = '/'; }
            guardUrl = null;
            history.replaceState(null, '', home);
            loadPage(home, false);
            return;
        }
        loadPage(location.href, false);
    });
})();

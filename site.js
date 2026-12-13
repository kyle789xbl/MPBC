/* Site-wide touches: gold sparks, reveal-on-scroll, scroll progress, back-to-top. */
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var css = document.createElement('style');
    var rules = '';

    /* ---------- Gold sparks behind the content ---------- */
    if (!reduce) {
        rules +=
            '.mpbc-dust{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}' +
            '.mpbc-dust i{position:absolute;bottom:-12px;border-radius:50%;opacity:0;' +
                'background:rgba(255,226,160,.9);box-shadow:0 0 10px 2px rgba(255,200,110,.8);' +
                'animation:mpbcDust linear infinite}' +
            'body.light-mode .mpbc-dust i{background:rgba(214,150,40,.75);box-shadow:0 0 6px rgba(214,150,40,.5)}' +
            '@keyframes mpbcDust{0%{transform:translate(0,0);opacity:0}12%{opacity:var(--o,.6)}' +
                '85%{opacity:var(--o,.6)}100%{transform:translate(var(--dx,0px),-108vh);opacity:0}}';

        var layer = document.createElement('div');
        layer.className = 'mpbc-dust';
        layer.setAttribute('aria-hidden', 'true');
        var count = window.innerWidth < 600 ? 26 : 48;
        for (var i = 0; i < count; i++) {
            var p = document.createElement('i');
            var size = (Math.random() * 3 + 2.5).toFixed(1);
            p.style.left = (Math.random() * 100).toFixed(2) + '%';
            p.style.width = p.style.height = size + 'px';
            p.style.animationDuration = (Math.random() * 10 + 12).toFixed(1) + 's';
            p.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
            p.style.setProperty('--dx', ((Math.random() - 0.5) * 160).toFixed(0) + 'px');
            p.style.setProperty('--o', (Math.random() * 0.35 + 0.6).toFixed(2));
            layer.appendChild(p);
        }
        document.body.insertBefore(layer, document.body.firstChild);
    }

    /* ---------- Living background: drifting light, slow rays, film grain ---------- */
    var aurora = document.createElement('div');
    aurora.className = 'mpbc-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    aurora.innerHTML = '<span class="a1"></span><span class="a2"></span><span class="a3"></span><i class="rays"></i><i class="grain"></i>';
    document.body.insertBefore(aurora, document.body.firstChild);

    /* ---------- Cursor spotlight on cards ---------- */
    if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('pointermove', function (e) {
            var card = e.target.closest && e.target.closest('.content-card, .leader-card, .verse-card, .h-card');
            if (!card) return;
            var r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        }, { passive: true });
    }

    /* ---------- Reveal on scroll ---------- */
    var targets = document.querySelectorAll(
        '.content-card, .leader-card, .verse-card, .speaker-item, .timeline-item, .time-item, [data-reveal]'
    );
    if (!reduce && 'IntersectionObserver' in window && targets.length) {
        rules +=
            '.mpbc-reveal{opacity:0;transform:translateY(26px);' +
                'transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1)}' +
            '.mpbc-reveal.mpbc-in{opacity:1;transform:none}';
        var io = new IntersectionObserver(function (entries) {
            var shown = 0;
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                var el = e.target;
                el.style.transitionDelay = Math.min(shown * 0.08, 0.4) + 's';
                shown++;
                el.classList.add('mpbc-in');
                io.unobserve(el);
                setTimeout(function () { el.style.transitionDelay = ''; el.classList.remove('mpbc-reveal', 'mpbc-in'); }, 1300);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        targets.forEach(function (el) { el.classList.add('mpbc-reveal'); io.observe(el); });
    }

    css.textContent = rules;
    document.head.appendChild(css);

    /* ---------- Scroll progress + back to top ---------- */
    var bar = document.createElement('div');
    bar.className = 'mpbc-progress';
    bar.setAttribute('aria-hidden', 'true');
    var top = document.createElement('button');
    top.className = 'mpbc-top';
    top.type = 'button';
    top.setAttribute('aria-label', 'Back to top');
    top.textContent = '↑';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    document.body.appendChild(bar);
    document.body.appendChild(top);

    function onScroll() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var y = window.scrollY || document.documentElement.scrollTop;
        bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
        if (y > 600) top.classList.add('show'); else top.classList.remove('show');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();

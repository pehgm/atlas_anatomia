(() => {
    const carousel = document.querySelector('.slider');
    if (!carousel) return;

    const track = carousel.querySelector('.slides');
    const slides = Array.from(track.querySelectorAll('.slide'));
    const prevBtn = carousel.querySelector('.slider-prev');
    const nextBtn = carousel.querySelector('.slider-next');
    const markersNav = carousel.querySelector('.slider-markers');
    const statusEl = document.getElementById('slider-status');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const getScrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');

    // Criar marcadores (bolinhas) para cada imagem
    const markers = slides.map((slide, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', slide.dataset.markerName || `Ir para imagem ${index + 1}`);
        btn.addEventListener('click', () => scrollToSlide(index));
        markersNav.appendChild(btn);
        return btn;
    });

    function getNearestIndex() {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        slides.forEach((slide, index) => {
            const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
            const distance = Math.abs(trackCenter - slideCenter);
            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = index;
            }
        });

        return closestIndex;
    }

    function scrollToSlide(index) {
        const clamped = (index + slides.length) % slides.length;
        const slide = slides[clamped];
        const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
        pendingIndex = clamped;
        updateMarkers(clamped);
        track.scrollTo({
            left: targetLeft,
            behavior: getScrollBehavior()
        });
    }

    let currentIndex = 0;
    let settledIndex = 0;
    let pendingIndex = null;
    let rafId = null;

    function updateMarkers(activeIdx) {
        if (activeIdx === currentIndex && markers[activeIdx]?.getAttribute('aria-current') === 'true') {
            return;
        }
        currentIndex = activeIdx;
        markers.forEach((btn, idx) => {
            if (idx === activeIdx) {
                btn.setAttribute('aria-current', 'true');
            } else {
                btn.removeAttribute('aria-current');
            }
        });
    }

    function onScrollSettled(announce = true) {
        const idx = getNearestIndex();
        pendingIndex = null;
        updateMarkers(idx);

        if (announce && idx !== settledIndex && statusEl) {
            const caption = slides[idx].dataset.caption || `Imagem ${idx + 1}`;
            statusEl.textContent = `${caption} — imagem ${idx + 1} de ${slides.length}`;
        }
        settledIndex = idx;
    }

    // Atualizar marcador durante a rolagem
    let scrollFallbackTimer = null;
    track.addEventListener('scroll', () => {
        if (pendingIndex === null && rafId === null) {
            rafId = requestAnimationFrame(() => {
                updateMarkers(getNearestIndex());
                rafId = null;
            });
        }

        if (!('onscrollend' in window)) {
            clearTimeout(scrollFallbackTimer);
            scrollFallbackTimer = setTimeout(() => onScrollSettled(true), 140);
        }
    }, { passive: true });

    if ('onscrollend' in window) {
        track.addEventListener('scrollend', () => onScrollSettled(true));
    }

    prevBtn.addEventListener('click', () => {
        const base = pendingIndex !== null ? pendingIndex : getNearestIndex();
        scrollToSlide(base - 1);
    });

    nextBtn.addEventListener('click', () => {
        const base = pendingIndex !== null ? pendingIndex : getNearestIndex();
        scrollToSlide(base + 1);
    });

    // Estado inicial (silencioso para leitores de tela)
    updateMarkers(0);
    settledIndex = 0;

    // ---------- LIGHTBOX (<dialog>) ----------
    const dialog = document.getElementById('img-lightbox');
    if (!dialog) return;

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCount = document.getElementById('lightbox-count');
    const closeBtn = dialog.querySelector('.lightbox-close');
    const lbPrevBtn = dialog.querySelector('.lightbox-prev');
    const lbNextBtn = dialog.querySelector('.lightbox-next');

    const items = slides.map((slide, index) => {
        const img = slide.querySelector('img');
        return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt') || '',
            caption: slide.dataset.caption || `Imagem ${index + 1}`
        };
    });

    let lightboxIndex = 0;

    function renderLightbox(index) {
        lightboxIndex = (index + items.length) % items.length;
        const item = items[lightboxIndex];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        lightboxCaption.textContent = item.caption;
        lightboxCount.textContent = `${lightboxIndex + 1} de ${items.length}`;
    }

    function openLightbox(index) {
        renderLightbox(index);
        dialog.showModal();
    }

    carousel.querySelectorAll('.slide-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const idx = Number(trigger.dataset.lightboxIndex) || 0;
            openLightbox(idx);
        });
    });

    closeBtn.addEventListener('click', () => dialog.close());
    lbPrevBtn.addEventListener('click', () => renderLightbox(lightboxIndex - 1));
    lbNextBtn.addEventListener('click', () => renderLightbox(lightboxIndex + 1));

    // Sincronizar o carrossel ao fechar o lightbox na imagem que o usuário estava vendo
    dialog.addEventListener('close', () => {
        if (lightboxIndex !== getNearestIndex()) {
            scrollToSlide(lightboxIndex);
        }
    });

    // Navegação por teclado dentro do lightbox
    dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            renderLightbox(lightboxIndex - 1);
        } else if (event.key === 'ArrowRight') {
            renderLightbox(lightboxIndex + 1);
        }
    });

    // Fallback de light-dismiss para navegadores sem suporte a closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        dialog.addEventListener('click', (event) => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            const isDialogContent = (
                rect.top <= event.clientY &&
                event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX &&
                event.clientX <= rect.left + rect.width
            );
            if (!isDialogContent) {
                dialog.close();
            }
        });
    }
})();

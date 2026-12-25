(() => {
    const triggers = Array.from(document.querySelectorAll('.img-lightbox-trigger'));
    const dialog = document.getElementById('img-lightbox');
    if (!triggers.length || !dialog) return;

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCount = document.getElementById('lightbox-count');
    const closeBtn = dialog.querySelector('.lightbox-close');
    const prevBtn = dialog.querySelector('.lightbox-prev');
    const nextBtn = dialog.querySelector('.lightbox-next');

    const items = triggers.map((trigger, index) => {
        const img = trigger.querySelector('img');
        return {
            src: img ? img.getAttribute('src') : '',
            alt: img ? (img.getAttribute('alt') || '') : '',
            caption: trigger.dataset.caption || (img ? img.getAttribute('alt') : '') || `Imagem ${index + 1}`
        };
    });

    const multiple = items.length > 1;
    if (!multiple) {
        if (prevBtn) prevBtn.hidden = true;
        if (nextBtn) nextBtn.hidden = true;
        if (lightboxCount) lightboxCount.hidden = true;
    }

    let currentIndex = 0;

    function render(index) {
        currentIndex = (index + items.length) % items.length;
        const item = items[currentIndex];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        lightboxCaption.textContent = item.caption;
        if (lightboxCount && multiple) {
            lightboxCount.textContent = `${currentIndex + 1} de ${items.length}`;
        }
    }

    triggers.forEach((trigger, index) => {
        trigger.addEventListener('click', () => {
            render(index);
            dialog.showModal();
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    if (prevBtn && multiple) prevBtn.addEventListener('click', () => render(currentIndex - 1));
    if (nextBtn && multiple) nextBtn.addEventListener('click', () => render(currentIndex + 1));

    if (multiple) {
        dialog.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') render(currentIndex - 1);
            else if (event.key === 'ArrowRight') render(currentIndex + 1);
        });
    }

    // Fallback de light-dismiss para navegadores sem suporte a closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        dialog.addEventListener('click', (event) => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            const inside = (
                rect.top <= event.clientY &&
                event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX &&
                event.clientX <= rect.left + rect.width
            );
            if (!inside) dialog.close();
        });
    }
})();

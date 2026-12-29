(() => {
    const slider = document.querySelector('.slider');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('input[name="review"]'));
    if (slides.length === 0) return;

    const prevButton = slider.querySelector('.arrow.left');
    const nextButton = slider.querySelector('.arrow.right');

    const getCurrentIndex = () => Math.max(0, slides.findIndex((slide) => slide.checked));

    const showSlide = (index) => {
        const nextIndex = (index + slides.length) % slides.length;
        slides[nextIndex].checked = true;
    };

    prevButton?.addEventListener('click', () => showSlide(getCurrentIndex() - 1));
    nextButton?.addEventListener('click', () => showSlide(getCurrentIndex() + 1));

    // Arrow keys work outside the native radio group behavior
    slider.addEventListener('keydown', (event) => {
        if (event.target instanceof HTMLInputElement) return;

        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showSlide(getCurrentIndex() - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showSlide(getCurrentIndex() + 1);
        }
    });

    // Touch swipe support
    let touchStartX = null;

    slider.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', (event) => {
        if (touchStartX === null) return;

        const deltaX = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;

        if (Math.abs(deltaX) < 40) return;
        showSlide(getCurrentIndex() + (deltaX < 0 ? 1 : -1));
    }, { passive: true });
})();

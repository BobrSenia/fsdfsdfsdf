const track = document.querySelector('.events__track');
const prevButton = document.querySelector('.events__arrow--prev');
const nextButton = document.querySelector('.events__arrow--next');

const getScrollAmount = () => {
    const card = track.querySelector('.event-card');

    if (!card) {
        return 0;
    }

    const cardStyle = getComputedStyle(track);
    const gap = parseFloat(cardStyle.gap) || 0;

    return card.offsetWidth + gap;
};

const updateButtons = () => {
    const maxScroll =
        track.scrollWidth - track.clientWidth;

    prevButton.disabled = track.scrollLeft <= 1;
    nextButton.disabled =
        track.scrollLeft >= maxScroll - 1;
};

nextButton.addEventListener('click', () => {
    track.scrollBy({
        left: getScrollAmount(),
        behavior: 'smooth'
    });
});

prevButton.addEventListener('click', () => {
    track.scrollBy({
        left: -getScrollAmount(),
        behavior: 'smooth'
    });
});

track.addEventListener('scroll', updateButtons);

window.addEventListener('resize', updateButtons);

updateButtons();
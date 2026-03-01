// Effets au scroll pour les sections
const sections = document.querySelectorAll('.fade-on-scroll');
const timelineItems = document.querySelectorAll('.timeline-item');

function onScroll() {
    const trigger = window.innerHeight * 0.85;

    sections.forEach(sec => {
        if (!sec.classList.contains('visible')) {
            const top = sec.getBoundingClientRect().top;
            if (top < trigger) sec.classList.add('visible');
        }
    });

    timelineItems.forEach(item => {
        if (!item.classList.contains('visible')) {
            const top = item.getBoundingClientRect().top;
            if (top < trigger) item.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', onScroll);
onScroll();


// Effet halo qui suit la souris
const halo = document.querySelector('.cursor-halo');

if (halo) {
    document.addEventListener('mousemove', (e) => {
        halo.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
}
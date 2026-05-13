// Mouse trailing blob effect
const blobs = document.querySelectorAll('.blob');
const heroContent = document.querySelector('.hero > *');

window.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 2;
    const y = (clientY / window.innerHeight - 0.5) * 2;
    
    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 30;
        blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });

    if (heroContent) {
        heroContent.parentElement.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    }
});

// Smooth reveal on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.8s ease-out";
    observer.observe(section);
});

// Navigation background change on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = "rgba(10, 10, 11, 0.8)";
        nav.style.backdropFilter = "blur(10px)";
        nav.style.padding = "1rem 2rem";
        nav.style.borderBottom = "1px solid rgba(255, 255, 255, 0.1)";
    } else {
        nav.style.background = "transparent";
        nav.style.backdropFilter = "none";
        nav.style.padding = "2rem 2rem";
        nav.style.borderBottom = "none";
    }
});

// Counter Animation
const counters = document.querySelectorAll('.counter-num');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Start counters when About section is visible
const aboutSection = document.querySelector('#about');
const aboutObserver = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) {
        startCounters();
        aboutObserver.unobserve(aboutSection);
    }
}, { threshold: 0.5 });

aboutObserver.observe(aboutSection);


// Mobile nav toggle
(function () {
    const navToggle = document.getElementById('nav-toggle');
    const siteNav = document.getElementById('site-nav');
    navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close nav on nav link click (mobile)
    siteNav.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
    });
})();

// Simple typing loop
(function () {
    const words = ['Web Developer','Software Developer','Web Designer','API Developer','Graphic Designer', 'Freelancer'];
    const el = document.getElementById('typed');
    let i = 0, j = 0, back = false;
    function type() {
    const word = words[i];
    if (!back) {
        el.textContent = word.slice(0, j+1);
        j++;
        if (j === word.length) { back = true; setTimeout(type, 800); return; }
    } else {
        el.textContent = word.slice(0, j-1);
        j--;
        if (j === 0) { back = false; i = (i+1) % words.length; }
    }
    setTimeout(type, back ? 60 : 90);
    }
    type();
})();

// Set "active" nav link on scroll
(function () {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
    function onScroll() {
    const pos = window.scrollY + 120; // offset
    sections.forEach(s => {
        const top = s.offsetTop;
        const bottom = top + s.offsetHeight;
        const id = s.getAttribute('id');
        const link = document.querySelector('.site-nav a[href="#' + id + '"]');
        if (!link) return;
        if (pos >= top && pos < bottom) {
        navLinks.forEach(n => n.classList.remove('active'));
        link.classList.add('active');
        }
    });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('DOMContentLoaded', onScroll);
})();

(function (){
const toggle = document.getElementById("nav-toggle");
const nav = document.getElementById("site-nav");

toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    const expanded = nav.classList.contains("open");
    toggle.setAttribute("aria-expanded", expanded);
});
});
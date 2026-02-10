document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Typing Effect
    const textElement = document.getElementById('typing-text');
    const phrases = ['Scalable Web Apps', 'Modern User Interfaces', 'Secure Backends'];
    let i = 0, j = 0, currentPhrase = [], isDeleting = false;

    function type() {
        textElement.innerHTML = currentPhrase.join('');
        const speed = isDeleting ? 50 : 150;

        if (!isDeleting && j <= phrases[i].length) {
            currentPhrase.push(phrases[i][j++]);
        } else if (isDeleting && j >= 0) {
            currentPhrase.pop();
            j--;
        }

        if (j === phrases[i].length) isDeleting = true;
        if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % phrases.length;
        }
        setTimeout(type, speed);
    }
    type();

    // 2. Scroll Reveal Observer
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 3. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Contact Form Submission
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.innerText = "Sent Successfully!";
        btn.style.background = "#fff";
        form.reset();
    });
});
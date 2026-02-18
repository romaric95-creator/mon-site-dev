document.addEventListener('DOMContentLoaded', () => {
    
    // Animation de révélation (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 50) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Lancement immédiat pour tester les éléments visibles

    // Gestion du formulaire (facultatif si tu utilises Formspree en direct)
    const form = document.querySelector('form');
    if(form) {
        form.addEventListener('submit', () => {
            console.log("Formulaire envoyé avec succès.");
        });
    }
});
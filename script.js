document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Sticky Button Visibility
    const stickyBtn = document.getElementById('stickyBtn');
    const heroSection = document.querySelector('.hero');
    
    if (stickyBtn && heroSection) {
        window.addEventListener('scroll', function() {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const scrollPosition = window.scrollY + window.innerHeight;

            // Show button after passing the hero section
            if (window.scrollY > heroBottom - 200) {
                stickyBtn.classList.add('visible');
            } else {
                stickyBtn.classList.remove('visible');
            }

            // Optional: Hide sticky button when reaching the footer or the main form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const contactTop = contactSection.offsetTop;
                if (window.scrollY + window.innerHeight > contactTop + 100) {
                    stickyBtn.classList.remove('visible');
                }
            }
        });
    }
});

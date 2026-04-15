document.addEventListener('DOMContentLoaded', () => {
    
    // Parallax effect for the hero section
    const heroSection = document.querySelector('.hero-card');
    const bgText = document.querySelector('.huge-bg-text');
    const profileImg = document.querySelector('.profile-img');

    if (window.innerWidth > 1024) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

            // Move background text opposite to mouse cursor for depth
            if (bgText) {
                // Keep the translate(-50%, -50%) as base
                bgText.style.transform = `translate(calc(-50% + ${xAxis * 1.5}px), calc(-50% + ${yAxis * 1.5}px))`;
            }

            // Move image slightly
            if (profileImg) {
                // Base transform is translateX(-50%) scale(1.15) defined in CSS
                profileImg.style.transform = `translateX(calc(-50% - ${xAxis}px)) translateY(${-yAxis}px) scale(1.15)`;
            }
        });

        // Reset transform on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            if (bgText) {
                bgText.style.transform = 'translate(-50%, -50%)';
                bgText.style.transition = 'transform 0.5s ease';
            }
            if (profileImg) {
                profileImg.style.transform = 'translateX(-50%) scale(1.15)';
                profileImg.style.transition = 'transform 0.5s ease';
            }
        });

        // Remove transition during mouse movement for smoother effect
        heroSection.addEventListener('mouseenter', () => {
            if (bgText) bgText.style.transition = 'none';
            if (profileImg) profileImg.style.transition = 'none';
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Email Modal Logic
    const emailModal = document.getElementById('emailModal');
    const openEmailModal = document.getElementById('openEmailModal');
    const closeEmailModal = document.getElementById('closeEmailModal');

    if (openEmailModal && emailModal && closeEmailModal) {
        // Open modal
        openEmailModal.addEventListener('click', (e) => {
            e.preventDefault();
            emailModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close modal via button
        closeEmailModal.addEventListener('click', () => {
            emailModal.classList.remove('show');
            document.body.style.overflow = '';
        });

        // Close modal when clicking outside
        emailModal.addEventListener('click', (e) => {
            if (e.target === emailModal) {
                emailModal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }

});

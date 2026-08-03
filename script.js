document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Interactive Background Particle Constellation Canvas ---
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        let mouseX = width / 2;
        let mouseY = height / 2;

        const particleCount = Math.min(Math.floor(width / 30), 45);
        const particles = [];

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 1.8 + 1;
                this.alpha = Math.random() * 0.4 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(220, 180, 120, ${this.alpha})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                p1.update();
                p1.draw();

                // Draw connecting lines between nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        const lineAlpha = (1 - dist / 130) * 0.15;
                        ctx.strokeStyle = `rgba(220, 180, 120, ${lineAlpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }

                // Subtle connection to mouse cursor
                const mdx = p1.x - mouseX;
                const mdy = p1.y - mouseY;
                const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                if (mdist < 160) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(mouseX, mouseY);
                    const mAlpha = (1 - mdist / 160) * 0.2;
                    ctx.strokeStyle = `rgba(220, 180, 120, ${mAlpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }

            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }

    // --- 2. Top Scroll Progress Indicator ---
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = `${scrollPercent}%`;
        });
    }

    // --- 3. Hero Parallax Effect ---
    const heroSection = document.querySelector('.hero-card');
    const bgText = document.querySelector('.huge-bg-text');
    const profileImg = document.querySelector('.profile-img');

    if (window.innerWidth > 1024 && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

            if (bgText) {
                bgText.style.transform = `translate(calc(-50% + ${xAxis * 1.5}px), calc(-50% + ${yAxis * 1.5}px))`;
            }

            if (profileImg) {
                profileImg.style.transform = `translateX(calc(-50% - ${xAxis}px)) translateY(${-yAxis}px) scale(1.15)`;
            }
        });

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

        heroSection.addEventListener('mouseenter', () => {
            if (bgText) bgText.style.transition = 'none';
            if (profileImg) profileImg.style.transition = 'none';
        });
    }

    // --- 4. Smooth Scrolling & Active Navigation Highlighting ---
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const sections = document.querySelectorAll('.hero-wrapper[id]');
    if (sections.length > 0 && navLinks.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.35
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${activeId}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
    }

    // --- 5. Interactive 3D Card Tilt Effect ---
    const tiltCards = document.querySelectorAll('.bento-box, .project-card');
    if (window.innerWidth > 768) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
                card.style.transition = 'transform 0.4s ease';
            });

            card.addEventListener('mouseenter', () => {
                card.style.transition = 'none';
            });
        });
    }

    // --- 6. Toast Notification & Copy-to-Clipboard ---
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');

    function showToast(message) {
        if (!toast) return;
        if (toastMsg) toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    document.querySelectorAll('[data-copy]').forEach(el => {
        el.addEventListener('click', (e) => {
            const textToCopy = el.getAttribute('data-copy');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied "${textToCopy}" to clipboard!`);
                }).catch(() => {
                    showToast('Failed to copy');
                });
            }
        });
    });

    // --- 7. Email Modal Logic ---
    const emailModal = document.getElementById('emailModal');
    const openEmailModal = document.getElementById('openEmailModal');
    const closeEmailModal = document.getElementById('closeEmailModal');

    const closeModal = () => {
        if (emailModal) {
            emailModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    };

    if (openEmailModal && emailModal && closeEmailModal) {
        openEmailModal.addEventListener('click', (e) => {
            e.preventDefault();
            emailModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });

        closeEmailModal.addEventListener('click', closeModal);

        emailModal.addEventListener('click', (e) => {
            if (e.target === emailModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && emailModal.classList.contains('show')) {
                closeModal();
            }
        });
    }

});

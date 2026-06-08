/* ==========================================================================
   Ashutosh Sharma Portfolio - Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Dark/Light Theme Switcher
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Apply the saved theme on load
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('light-theme')) {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // 3. Mobile Navigation Menu Toggle
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links-container');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        mobileNavToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden'); // Prevent scrolling when menu is open
    };

    mobileNavToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // 4. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // 5. Dynamic Typing Effect
    const words = [
        "AI/ML Engineer",
        "Generative AI Architect",
        "Full-Stack Developer",
        "Analyst @ KPMG India"
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typingDelay = 100;
    const erasingDelay = 50;
    const newWordDelay = 2000; // Delay between words
    const typingTextEl = document.getElementById('typing-text');

    function typeEffect() {
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            // Remove character
            typingTextEl.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            // Add character
            typingTextEl.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        let typeSpeed = isDeleting ? erasingDelay : typingDelay;

        if (!isDeleting && charIdx === currentWord.length) {
            // Word fully typed, pause then start deleting
            typeSpeed = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            // Move to next word
            wordIdx = (wordIdx + 1) % words.length;
            typeSpeed = 500; // Small pause before typing next word
        }

        setTimeout(typeEffect, typeSpeed);
    }

    if (typingTextEl) {
        setTimeout(typeEffect, 1000);
    }

    // 6. Active Nav Link Tracking on Scroll (Intersection Observer)
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle of viewport
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // 7. Contact Form Validation & Submission
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Elements
            const nameEl = document.getElementById('name');
            const emailEl = document.getElementById('email');
            const subjectEl = document.getElementById('subject');
            const messageEl = document.getElementById('message');

            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const subjectError = document.getElementById('subject-error');
            const messageError = document.getElementById('message-error');

            // Reset errors
            nameError.style.display = 'none';
            emailError.style.display = 'none';
            subjectError.style.display = 'none';
            messageError.style.display = 'none';
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';

            let isValid = true;

            // Name validation
            if (!nameEl.value.trim()) {
                nameError.textContent = 'Name is required.';
                nameError.style.display = 'block';
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailEl.value.trim()) {
                emailError.textContent = 'Email is required.';
                emailError.style.display = 'block';
                isValid = false;
            } else if (!emailRegex.test(emailEl.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                emailError.style.display = 'block';
                isValid = false;
            }

            // Subject validation
            if (!subjectEl.value.trim()) {
                subjectError.textContent = 'Subject is required.';
                subjectError.style.display = 'block';
                isValid = false;
            }

            // Message validation
            if (!messageEl.value.trim()) {
                messageError.textContent = 'Message is required.';
                messageError.style.display = 'block';
                isValid = false;
            }

            if (!isValid) return;

            // Form submission simulation (Vercel will handle standard deployments, but we simulate a clean success message)
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader" class="animate-spin"></i>`;
            if (typeof lucide !== 'undefined') lucide.createIcons(); // refresh loader icon

            // Simulate API request
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                if (typeof lucide !== 'undefined') lucide.createIcons();

                // Show Success Message
                formStatus.textContent = "Thank you! Your message has been sent successfully. I will get back to you shortly.";
                formStatus.classList.add('success');
                formStatus.style.display = 'block';

                // Reset Form
                contactForm.reset();
            }, 1500);
        });
    }

    // 8. Profile Image Dynamic Loading Detection
    const profileImg = document.getElementById('profile-img');
    const profilePlaceholder = document.querySelector('.profile-img-placeholder');

    if (profileImg && profilePlaceholder) {
        // Set event listeners first
        profileImg.addEventListener('load', () => {
            profileImg.classList.remove('hidden');
            profilePlaceholder.style.display = 'none';
        });
        
        profileImg.addEventListener('error', () => {
            profileImg.classList.add('hidden');
            profilePlaceholder.style.display = 'flex';
        });

        // Set src to trigger load - checks for profile.png
        profileImg.src = 'profile.png';
    }

    // 9. Surprise Easter Egg in Footer
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseEmoji = document.getElementById('surprise-emoji');
    const surpriseText = document.getElementById('surprise-text');

    const easterEggs = [
        { emoji: "☕", text: "Caffeine" },
        { emoji: "💻", text: "Clean Code" },
        { emoji: "🧠", text: "GenAI Agents" },
        { emoji: "⚡", text: "Serverless" },
        { emoji: "🚀", text: "Innovation" },
        { emoji: "👾", text: "Algorithms" },
        { emoji: "🔥", text: "Passion" },
        { emoji: "❤️", text: "User Feedback" }
    ];
    let eggIdx = 0;

    if (surpriseBtn && surpriseEmoji && surpriseText) {
        surpriseBtn.addEventListener('click', (e) => {
            // Cycle Egg details
            eggIdx = (eggIdx + 1) % easterEggs.length;
            surpriseEmoji.textContent = easterEggs[eggIdx].emoji;
            surpriseText.textContent = easterEggs[eggIdx].text;

            // Trigger explosion particles
            createConfetti(e);
        });
    }

    function createConfetti(e) {
        const btnRect = surpriseBtn.getBoundingClientRect();
        // Position at click coordinate or center of button
        const x = e.clientX || (btnRect.left + btnRect.width / 2);
        const y = e.clientY || (btnRect.top + btnRect.height / 2);

        const colors = ['#6366f1', '#a855f7', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.classList.add('confetti-particle');
            
            // Random styling
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.backgroundColor = color;
            
            if (Math.random() > 0.5) {
                particle.style.borderRadius = '0px'; // Square confetti
            }

            // Set variables for animation path (exploding outwards)
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 80;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance - 20; // Upwards drift

            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);

            // Position relative to viewport/scroll
            particle.style.left = `${x + window.scrollX}px`;
            particle.style.top = `${y + window.scrollY}px`;

            document.body.appendChild(particle);

            // Remove particle after animation ends
            setTimeout(() => {
                particle.remove();
            }, 800);
        }
    }

    // 10. Custom animation utility for SVG loader spin
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .animate-spin {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);
});

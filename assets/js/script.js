document.addEventListener("DOMContentLoaded", function() {

    tsParticles.load("particles-js", {
        fpsLimit: 60,
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.3, random: true },
            size: { value: 2, random: true },
            links: {
                enable: true,
                distance: 150,
                color: "#8cc63e", // Highlight color
                opacity: 0.2,
                width: 1
            },
            move: { enable: true, speed: 1, direction: "none", out_mode: "out" }
        },
        interactivity: {
            detect_on: "canvas",
            events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" } },
            modes: {
                grab: { distance: 140, line_opacity: 0.5 },
                push: { particles_nb: 4 }
            }
        },
        detectRetina: true
    });
    
    // Hamburger Menu Logic
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        if (hamburger && hamburger.classList.contains("active")) {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
    }));
    
    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);
    
    const sections = gsap.utils.toArray('section');
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top center', 
            end: 'bottom center',
            onToggle: self => {
                const navLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
                if (navLink) {
                    if (self.isActive) {
                        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                        navLink.classList.add('active');
                    } else {
                        navLink.classList.remove('active');
                    }
                }
            }
        });
    });

    const animateUp = (element, trigger, stagger = 0.2) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: trigger || element,
                start: "top 85%",
                toggleActions: "play reverse play reverse" 
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: stagger
        });
    };

    animateUp(".about-grid > div");
    animateUp(".product-card", ".product-item-grid");
    animateUp(".location-card", ".locations-grid", 0.1);
    animateUp(".blog-card", ".blog-grid", 0.1);
    animateUp(".job-item", ".job-listings", 0.1);
    animateUp(".contact-grid > div");
});
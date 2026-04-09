document.addEventListener('DOMContentLoaded', () => {

    // =========================
    // MOBILE NAVIGATION
    // =========================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('nav-active');

        // Animate Hamburger
        hamburger.classList.toggle('toggle');
    });

    // Close nav when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            }
        });
    });


    // =========================
    // COUNTER ANIMATION
    // =========================
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the #, the faster the count

    const startCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        
        const updateCount = () => {
            const count = +counter.innerText;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };

    // Use Intersection Observer to trigger counter only when visible
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                observer.unobserve(entry.target); // Stop observing after it has animated
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the element is visible

    counters.forEach(counter => {
        observer.observe(counter);
    });


    // =========================
    // CONTACT FORM ROCKET LAUNCH
    // =========================
    const contactForm = document.getElementById('contactForm');
    const rocketAnimation = document.getElementById('rocket-animation');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from actually submitting/reloading

        // Play the rocket animation
        rocketAnimation.play();

        // Optional: Reset form and animation after a delay
        setTimeout(() => {
            alert('Your mission has been launched! We will get back to you soon.');
            contactForm.reset();
            rocketAnimation.stop();
        }, 3000); // 3-second delay
    });

});


// --- 2. Typing Animation ---
const roles = ["Full Stack Developer", "Django Developer", "Frontend Developer"];
let i = 0, j = 0, current = "", isDeleting = false;
function type() {
    current = roles[i];
    const typingElement = document.getElementById("typing");
    if (!typingElement) return;

    typingElement.innerHTML = isDeleting 
        ? current.substring(0, j--) 
        : current.substring(0, j++);

    if (!isDeleting && j === current.length + 1) { isDeleting = true; setTimeout(type, 1000); return; }
    if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % roles.length; }

    setTimeout(type, isDeleting ? 50 : 100);
}
document.addEventListener("DOMContentLoaded", type);


//______________________________________________

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 2500); // match animation duration

});
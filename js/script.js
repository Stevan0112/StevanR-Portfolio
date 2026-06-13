// Handle mobile menu dan badge toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const internshipBadge = document.getElementById('internship-badge');

menuBtn.addEventListener('click', () => {
    if (mobileMenu.classList.contains("max-h-0")) {
        mobileMenu.classList.remove(
            "max-h-0",
            "opacity-0"
        );

        mobileMenu.classList.add(
            "max-h-96", 
            "opacity-100"
        );
        
        internshipBadge.classList.add("hidden");

        menuBtn.textContent = '✕';
    } else {
        mobileMenu.classList.remove(
            "max-h-96", 
            "opacity-100"
        );
        mobileMenu.classList.add(
            "max-h-0", 
            "opacity-0"
        );

        internshipBadge.classList.remove("hidden");

        menuBtn.textContent = '☰';
    }
});

document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove(
            "max-h-96", 
            "opacity-100"
        );
        mobileMenu.classList.add(
            "max-h-0", 
            "opacity-0"
        );
        menuBtn.textContent = '☰';
    });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.remove(
            'opacity-0', 
            'translate-y-10', 
            'pointer-events-none'
        );

        scrollTopBtn.classList.add(
            'opacity-100', 
            'translate-y-0', 
            'pointer-events-auto'
        );

    } else {
        scrollTopBtn.classList.remove(
            'opacity-100', 
            'translate-y-0', 
            'pointer-events-auto'
        );

        scrollTopBtn.classList.add(
            'opacity-0', 
            'translate-y-10', 
            'pointer-events-none'
        );
    }
});
// Scroll ke atas saat tombol diklik
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
// Initialize AOS
AOS.init({ duration: 1000, once: true });

// 1. Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 500);
    }, 1500);
});

// 2. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 3. Automatic Hero Slideshow
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 5000); // Runs every 5 seconds

// 4. Advanced Booking Logic & WhatsApp Redirect
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;

    // Validation: Date cannot be in the past
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0,0,0,0);

    if (selectedDate < today) {
        alert("Please select a future date. Time travel isn't on the menu yet!");
        return;
    }

    // Phone Validation (Basic)
    if (phone.length < 10) {
        alert("Please enter a valid phone number.");
        return;
    }

    // Redirect to WhatsApp
    const myNumber = "234XXXXXXXXXX"; // Replace with your number
    const message = `✨ *SOFRAH ELITE BOOKING* ✨%0A%0A*Guest:* ${name}%0A*Phone:* ${phone}%0A*Date:* ${date}%0A%0A_Please confirm my table._`;
    window.open(`https://wa.me/${myNumber}?text=${message}`, '_blank');
});
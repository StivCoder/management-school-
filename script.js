// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Image Carousel in Hero Section with Enhanced Dynamics
const imageCarousel = document.getElementById('imageCarousel');
const images = imageCarousel.querySelectorAll('img');
let currentImageIndex = 0;

// Create carousel indicators
const indicatorsContainer = document.getElementById('carouselIndicators');
if (indicatorsContainer && images.length > 0) {
    images.forEach((img, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentImageIndex = index;
            showImage(currentImageIndex);
        });
        indicatorsContainer.appendChild(dot);
    });
}

function showImage(index) {
    // Remove active class from all images and dots
    images.forEach(img => img.classList.remove('active'));
    document.querySelectorAll('.carousel-dot').forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current image and dot
    images[index].classList.add('active');
    const dots = document.querySelectorAll('.carousel-dot');
    if (dots[index]) dots[index].classList.add('active');
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    showImage(currentImageIndex);
}

// Initialize carousel
if (images.length > 0) {
    showImage(0);
    // Change image every 6 seconds to match animation duration
    setInterval(nextImage, 6000);
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you would typically send this to a server
        // For now, we'll just show a success message
        alert(`Thank you for your message, ${name}! We will get back to you at ${email} soon.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Parallax effect on hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const carousel = document.querySelector('.image-carousel');
    
    if (hero && carousel) {
        const scrollPosition = window.pageYOffset;
        // Apply parallax effect to carousel
        carousel.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.stat-card, .feature-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});
// Admission Form Handler - Special Needs Toggle
const specialNeedsSelect = document.getElementById('specialNeeds');
const specialNeedsDetails = document.getElementById('specialNeedsDetails');

if (specialNeedsSelect && specialNeedsDetails) {
    specialNeedsSelect.addEventListener('change', (e) => {
        if (e.target.value === 'yes') {
            specialNeedsDetails.style.display = 'grid';
        } else {
            specialNeedsDetails.style.display = 'none';
        }
    });
}

// Admission Form Submission Handler
const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(admissionForm);
        const data = Object.fromEntries(formData);
        
        // Log form data (for now - will connect to backend later)
        console.log('Admission Form Submitted:', data);
        
        // Show success message
        alert('Thank you for submitting your application! We will contact you shortly.');
        
        // Reset form
        admissionForm.reset();
        if (specialNeedsDetails) {
            specialNeedsDetails.style.display = 'none';
        }
        
        // TODO: Replace with your backend API endpoint
        // Example:
        // const response = await fetch('your-backend-url/admission', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(data)
        // });
        // const result = await response.json();
        // if (result.success) {
        //     alert('Application submitted successfully!');
        // }
    });
}
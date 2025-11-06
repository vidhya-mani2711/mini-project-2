// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Slider functionality
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevButton = document.getElementById('prevSlide');
    const nextButton = document.getElementById('nextSlide');
    
    let currentSlide = 0;
    let slideInterval;

    // Initialize first slide
    slides[0].classList.add('active');
    dots[0].classList.add('active');

    function showSlide(index) {
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        // Update current slide index
        currentSlide = (index + slides.length) % slides.length;
        
        // Add active class to new slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Event listeners for navigation
    prevButton.addEventListener('click', () => {
        prevSlide();
        resetAutoScroll();
    });

    nextButton.addEventListener('click', () => {
        nextSlide();
        resetAutoScroll();
    });

    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetAutoScroll();
        });
    });

    // Auto-scroll functionality
    function startAutoScroll() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoScroll() {
        clearInterval(slideInterval);
    }

    function resetAutoScroll() {
        stopAutoScroll();
        startAutoScroll();
    }

    // Start auto-scroll
    startAutoScroll();

    // Pause auto-scroll when hovering over slider
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', stopAutoScroll);
    sliderContainer.addEventListener('mouseleave', startAutoScroll);

    // Features carousel auto-scroll
    const featuresTrack = document.querySelector('.features-track');
    const featureCards = document.querySelectorAll('.feature-card');
    const featuresPrev = document.getElementById('features-prev');
    const featuresNext = document.getElementById('features-next');
    const featuresDots = document.getElementById('features-dots');
    let featureIndex = 0;
    let featureTimer;

    function buildFeatureDots() {
        if (!featuresDots) return;
        featuresDots.innerHTML = '';
        const pages = Math.ceil(featureCards.length);
        for (let i = 0; i < pages; i++) {
            const d = document.createElement('button');
            d.className = 'w-2 h-2 rounded-full bg-white/50';
            d.dataset.index = i;
            d.addEventListener('click', () => {
                scrollToFeature(i);
                resetFeatureTimer();
            });
            featuresDots.appendChild(d);
        }
        updateFeatureDots();
    }

    function updateFeatureDots() {
        if (!featuresDots) return;
        const dots = Array.from(featuresDots.children);
        dots.forEach(d => d.classList.remove('bg-white'));
        const idx = Math.round(featureIndex);
        if (dots[idx]) dots[idx].classList.add('bg-white');
    }

    function scrollToFeature(idx) {
        if (!featuresTrack || featureCards.length === 0) return;
        const card = featureCards[idx % featureCards.length];
        const left = card.offsetLeft;
        featuresTrack.scrollTo({ left, behavior: 'smooth' });
        featureIndex = idx;
        updateFeatureDots();
    }

    function nextFeature() {
        if (!featuresTrack) return;
        featureIndex = (featureIndex + 1) % featureCards.length;
        scrollToFeature(featureIndex);
    }

    function prevFeature() {
        if (!featuresTrack) return;
        featureIndex = (featureIndex - 1 + featureCards.length) % featureCards.length;
        scrollToFeature(featureIndex);
    }

    function startFeatureTimer() {
        featureTimer = setInterval(nextFeature, 4000);
    }

    function stopFeatureTimer() {
        clearInterval(featureTimer);
    }

    function resetFeatureTimer() {
        stopFeatureTimer();
        startFeatureTimer();
    }

    if (featuresTrack && featureCards.length) {
        // initialize
        buildFeatureDots();
        startFeatureTimer();

        featuresTrack.addEventListener('mouseenter', stopFeatureTimer);
        featuresTrack.addEventListener('mouseleave', startFeatureTimer);

        if (featuresPrev) featuresPrev.addEventListener('click', () => { prevFeature(); resetFeatureTimer(); });
        if (featuresNext) featuresNext.addEventListener('click', () => { nextFeature(); resetFeatureTimer(); });

        // update index on manual scroll
        let scrollTimeout;
        featuresTrack.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // find nearest card
                const scrollLeft = featuresTrack.scrollLeft;
                let nearest = 0;
                let minDiff = Infinity;
                featureCards.forEach((c, i) => {
                    const diff = Math.abs(c.offsetLeft - scrollLeft);
                    if (diff < minDiff) { minDiff = diff; nearest = i; }
                });
                featureIndex = nearest;
                updateFeatureDots();
            }, 120);
        });
    }

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Here you would typically send this data to a server
            console.log('Form submitted:', data);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Gallery filter functionality
    const galleryFilters = document.querySelectorAll('[data-filter]');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryFilters.length && galleryItems.length) {
        galleryFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                const filterValue = filter.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Update active filter
                galleryFilters.forEach(f => f.classList.remove('bg-amber-700'));
                filter.classList.add('bg-amber-700');
            });
        });
    }

    // Gallery image modal functionality
    const imageContainers = document.querySelectorAll('.gallery-image-container');
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const closeModal = document.getElementById('close-modal');
    const prevImage = document.getElementById('prev-image');
    const nextImage = document.getElementById('next-image');
    let currentImageIndex = 0;
    let currentImages = [];

    if (imageContainers.length && imageModal) {
        imageContainers.forEach((container, index) => {
            container.addEventListener('click', () => {
                const img = container.querySelector('.gallery-image');
                const caption = container.querySelector('p').textContent;
                currentImages = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) .gallery-image'));
                currentImageIndex = currentImages.indexOf(img);
                
                showImage(currentImageIndex);
                imageModal.classList.remove('hidden');
                imageModal.classList.add('flex');
            });
        });

        function showImage(index) {
            modalImage.src = currentImages[index].src;
            modalCaption.textContent = currentImages[index].closest('.gallery-image-container').querySelector('p').textContent;
            currentImageIndex = index;
        }

        closeModal.addEventListener('click', () => {
            imageModal.classList.remove('flex');
            imageModal.classList.add('hidden');
        });

        prevImage.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
            showImage(currentImageIndex);
        });

        nextImage.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % currentImages.length;
            showImage(currentImageIndex);
        });

        // Close modal when clicking outside the image
        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal) {
                imageModal.classList.remove('flex');
                imageModal.classList.add('hidden');
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!imageModal.classList.contains('hidden')) {
                if (e.key === 'ArrowLeft') {
                    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
                    showImage(currentImageIndex);
                } else if (e.key === 'ArrowRight') {
                    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
                    showImage(currentImageIndex);
                } else if (e.key === 'Escape') {
                    imageModal.classList.remove('flex');
                    imageModal.classList.add('hidden');
                }
            }
        });
    }

    // Testimonials carousel behavior
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialPrev = document.getElementById('testimonial-prev');
    const testimonialNext = document.getElementById('testimonial-next');
    const testimonialDots = document.getElementById('testimonial-dots');
    let testimonialIndex = 0;
    let testimonialTimer;

    function buildTestimonialDots() {
        if (!testimonialDots) return;
        testimonialDots.innerHTML = '';
        for (let i = 0; i < testimonialCards.length; i++) {
            const b = document.createElement('button');
            b.className = 'dot';
            b.dataset.index = i;
            b.addEventListener('click', () => {
                scrollToTestimonial(i);
                resetTestimonialTimer();
            });
            testimonialDots.appendChild(b);
        }
        updateTestimonialDots();
    }

    function updateTestimonialDots() {
        if (!testimonialDots) return;
        const dots = Array.from(testimonialDots.children);
        dots.forEach(d => d.classList.remove('active'));
        const idx = Math.round(testimonialIndex) % dots.length;
        if (dots[idx]) dots[idx].classList.add('active');
    }

    function scrollToTestimonial(idx) {
        if (!testimonialsTrack || testimonialCards.length === 0) return;
        const card = testimonialCards[idx % testimonialCards.length];
        // center the card in the track
        const trackWidth = testimonialsTrack.clientWidth;
        const cardWidth = card.clientWidth;
        const left = Math.max(0, Math.round(card.offsetLeft - (trackWidth - cardWidth) / 2));
        testimonialsTrack.scrollTo({ left, behavior: 'smooth' });
        testimonialIndex = idx;
        updateTestimonialDots();
    }

    function nextTestimonial() {
        testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
        scrollToTestimonial(testimonialIndex);
    }

    function prevTestimonial() {
        testimonialIndex = (testimonialIndex - 1 + testimonialCards.length) % testimonialCards.length;
        scrollToTestimonial(testimonialIndex);
    }

    function startTestimonialTimer() {
        testimonialTimer = setInterval(nextTestimonial, 4500);
    }

    function stopTestimonialTimer() {
        clearInterval(testimonialTimer);
    }

    function resetTestimonialTimer() {
        stopTestimonialTimer();
        startTestimonialTimer();
    }

    if (testimonialsTrack && testimonialCards.length) {
        buildTestimonialDots();
        startTestimonialTimer();

        testimonialsTrack.addEventListener('mouseenter', stopTestimonialTimer);
        testimonialsTrack.addEventListener('mouseleave', startTestimonialTimer);

        if (testimonialPrev) testimonialPrev.addEventListener('click', () => { prevTestimonial(); resetTestimonialTimer(); });
        if (testimonialNext) testimonialNext.addEventListener('click', () => { nextTestimonial(); resetTestimonialTimer(); });

        // update index on manual scroll
        let tScrollTimeout;
        testimonialsTrack.addEventListener('scroll', () => {
            clearTimeout(tScrollTimeout);
            tScrollTimeout = setTimeout(() => {
                    const scrollLeft = testimonialsTrack.scrollLeft;
                    const trackCenter = scrollLeft + testimonialsTrack.clientWidth / 2;
                    let nearest = 0; let minDiff = Infinity;
                    testimonialCards.forEach((c, i) => {
                        const cardCenter = c.offsetLeft + c.clientWidth / 2;
                        const diff = Math.abs(cardCenter - trackCenter);
                        if (diff < minDiff) { minDiff = diff; nearest = i; }
                    });
                    testimonialIndex = nearest;
                    updateTestimonialDots();
                }, 120);
        });
    }

    // Booking modal functionality
    const bookingButtons = document.querySelectorAll('a[href="contact.html"]');
    const bookingModal = document.getElementById('booking-modal');
    const closeBooking = document.getElementById('close-booking');
    const bookingForm = document.getElementById('booking-form');

    if (bookingButtons.length && bookingModal && closeBooking && bookingForm) {
        bookingButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                if (button.classList.contains('bg-amber-600')) { // Only for booking buttons
                    e.preventDefault();
                    bookingModal.classList.remove('hidden');
                    bookingModal.classList.add('flex');
                }
            });
        });

        closeBooking.addEventListener('click', () => {
            bookingModal.classList.remove('flex');
            bookingModal.classList.add('hidden');
        });

        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData);
            console.log('Booking submitted (sending to API):', data);

            try {
                const res = await fetch('http://localhost:3000/api/bookings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const json = await res.json();
                if (res.ok && json.ok) {
                    alert('Thank you — your booking was received. We will contact you shortly to confirm.');
                    bookingForm.reset();
                    bookingModal.classList.remove('flex');
                    bookingModal.classList.add('hidden');
                } else {
                    console.error('Booking API error', json);
                    alert('There was a problem saving your booking. Please try again later.');
                }
            } catch (err) {
                console.error('Network or server error while sending booking', err);
                alert('Unable to reach the booking server. Make sure the backend is running.');
            }
        });

        // Close modal when clicking outside
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('flex');
                bookingModal.classList.add('hidden');
            }
        });
    }
});
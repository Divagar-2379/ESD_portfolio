 // Function to set the theme and update UI
 function setTheme(theme) {
    document.body.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    var switchThemeBtn = document.getElementById('switchTheme');
    if (switchThemeBtn) {
        switchThemeBtn.innerHTML = theme === 'dark' ?  '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
    }
    //console.log(`Switched to ${theme} theme`);
}

var currentTheme = localStorage.getItem('theme') || 'dark';
setTheme(currentTheme);

// Event listener for the switch theme button
var switchThemeBtn = document.getElementById('switchTheme');
if (switchThemeBtn) {
    switchThemeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(currentTheme);
    });
}

//AOS Initiliaze
AOS.init();

// Hamburger Menu Toggle Enhancement
document.addEventListener('DOMContentLoaded', () => {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const offcanvasNavbar = document.getElementById('offcanvasNavbar');
    
    if (navbarToggler && offcanvasNavbar) {
        // Update aria-expanded attribute on toggle
        offcanvasNavbar.addEventListener('show.bs.offcanvas', () => {
            navbarToggler.setAttribute('aria-expanded', 'true');
        });
        
        offcanvasNavbar.addEventListener('hide.bs.offcanvas', () => {
            navbarToggler.setAttribute('aria-expanded', 'false');
        });
    }
});

// Fixed Header & back to top button on Scroll
window.addEventListener('scroll', () => {
    // fixed header
    const header = document.getElementById('header');
    if (window.scrollY > 30 && !header.classList.contains('fixed-top')) {
        header.classList.add('fixed-top');
        document.getElementById('offcanvasNavbar').classList.add('fixedHeaderNavbar');
    } else if (window.scrollY <= 30 && header.classList.contains('fixed-top')) {
        header.classList.remove('fixed-top');
        document.getElementById('offcanvasNavbar').classList.remove('fixedHeaderNavbar');
    }

    //backtotop
    const backToTopButton = document.getElementById("backToTopButton");
    if (window.scrollY > 400 && backToTopButton.style.display === 'none') {
        backToTopButton.style.display = 'block';
    } else if (window.scrollY <= 400 && backToTopButton.style.display === 'block') {
        backToTopButton.style.display = 'none';
    }
});


//jumping to top function
function scrollToTop(){
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

//Testimonial Slider
$(document).ready(function(){
    $("#testimonial-slider").owlCarousel({
        items:3,
        nav:true,
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive:{
            0:{
                items:1,
            },
            768:{
                items:2,
            },
            1170:{
                items:3,
            }
        }
    });
});

// Weekly Sessions Navigation
document.addEventListener('DOMContentLoaded', function() {
    const weekButtons = document.querySelectorAll('.week-btn');
    const weekContents = document.querySelectorAll('.week-content');
    const prevWeekButtons = document.querySelectorAll('.prev-week');
    const nextWeekButtons = document.querySelectorAll('.next-week');
    const weekCloseButtons = document.querySelectorAll('.week-close');
    
    // Store initialized slideshows
    const initializedSlideshows = {};

    function showWeek(weekNumber) {
        // Update active button
        weekButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.week-btn[data-week="${weekNumber}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Show corresponding content
        weekContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === `week-${weekNumber}`) {
                content.classList.add('active');
                // Initialize slideshow if not already initialized
                if (!initializedSlideshows[content.id]) {
                    initializedSlideshows[content.id] = initSlideshow(content.id);
                }
            }
        });
        
        // Update navigation buttons state
        updateWeekNavigation(weekNumber);
    }

    function closeAllWeeks() {
        weekContents.forEach(content => {
            content.classList.remove('active');
        });
        weekButtons.forEach(btn => {
            btn.classList.remove('active');
        });
    }

    function updateWeekNavigation(currentWeek) {
        const prevButtons = document.querySelectorAll('.prev-week');
        const nextButtons = document.querySelectorAll('.next-week');
        
        // Enable/disable previous button
        if (currentWeek == 1) {
            prevButtons.forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.5';
            });
        } else {
            prevButtons.forEach(btn => {
                btn.disabled = false;
                btn.style.opacity = '1';
            });
        }
        
        // Enable/disable next button
        if (currentWeek == 9 || currentWeek == 10) {
            nextButtons.forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.5';
            });
        } else {
            nextButtons.forEach(btn => {
                btn.disabled = false;
                btn.style.opacity = '1';
            });
        }
    }

    weekButtons.forEach(button => {
        button.addEventListener('click', () => {
            const weekId = button.getAttribute('data-week');
            showWeek(weekId);
        });
    });

    // Close button functionality
    weekCloseButtons.forEach(button => {
        button.addEventListener('click', () => {
            closeAllWeeks();
        });
    });

    // Next week navigation
    nextWeekButtons.forEach(button => {
        button.addEventListener('click', () => {
            const activeBtn = document.querySelector('.week-btn.active');
            if (activeBtn) {
                const currentWeek = activeBtn.getAttribute('data-week');
                if (currentWeek < 9) {
                    showWeek(parseInt(currentWeek) + 1);
                }
            }
        });
    });

    // Previous week navigation
    prevWeekButtons.forEach(button => {
        button.addEventListener('click', () => {
            const activeBtn = document.querySelector('.week-btn.active');
            if (activeBtn) {
                const currentWeek = activeBtn.getAttribute('data-week');
                if (currentWeek > 1) {
                    showWeek(parseInt(currentWeek) - 1);
                }
            }
        });
    });

    // Slideshow functionality
    function initSlideshow(weekId) {
        const slideshow = document.querySelector(`#${weekId} .slideshow`);
        const slides = document.querySelectorAll(`#${weekId} .slide`);
        const dots = document.querySelectorAll(`#${weekId} .dot`);
        const prevBtn = document.querySelector(`#${weekId} .prev`);
        const nextBtn = document.querySelector(`#${weekId} .next`);
        
        if (!slideshow || slides.length === 0) return;
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        // Function to show a specific slide
        function showSlide(index) {
            if (index >= totalSlides) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = totalSlides - 1;
            } else {
                currentSlide = index;
            }
            
            slideshow.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }
        
        // Event listeners for buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
            });
        }
        
        // Event listeners for dots
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                showSlide(i);
            });
        });
        
        // Auto-advance slideshow
        let slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
        
        // Pause on hover
        if (slideshow.parentElement) {
            slideshow.parentElement.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            slideshow.parentElement.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => {
                    showSlide(currentSlide + 1);
                }, 5000);
            });
        }
        
        return { showSlide, currentSlide };
    }

    // Initialize the first week's slideshow and navigation
    const firstWeek = document.querySelector('.week-content.active');
    if (firstWeek && !initializedSlideshows[firstWeek.id]) {
        initializedSlideshows[firstWeek.id] = initSlideshow(firstWeek.id);
    }
    updateWeekNavigation(1);
});

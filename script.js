// ==================== COMPLETE SCRIPT.JS ====================
// All features: Typing Animation, Photo Upload with LocalStorage,
// Mobile Menu, Smooth Scroll, Animations, and more

// ===== TYPING ANIMATION =====
const typedTextSpan = document.querySelector('.typed-text');
const cursorSpan = document.querySelector('.cursor');

const textArray = ['Full Stack Developer', 'Video Editor', 'C# Specialist', 'Desktop App Developer'];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove('typing');
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove('typing');
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

// ===== PHOTO UPLOAD & STORAGE =====
const photoUpload = document.getElementById('photoUpload');
const profilePreview = document.getElementById('profilePhotoPreview');
const resetPhotoBtn = document.getElementById('resetPhotoBtn');

// Default photo path
const DEFAULT_PHOTO = 'photo_2026-03-01_22-40-03.jpg';

// Initialize everything when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Start typing animation
    if (textArray.length) setTimeout(type, newTextDelay + 250);
    
    // Initialize photo
    initializePhoto();
    
    // Initialize storage status indicator
    addStorageStatus();
    
    // Set current year in footer
    updateFooterYear();
});

// Function to initialize photo on page load
function initializePhoto() {
    const savedPhoto = localStorage.getItem('profilePhoto');
    
    if (savedPhoto) {
        // Use saved photo from localStorage
        profilePreview.innerHTML = `<img src="${savedPhoto}" alt="Profile Photo" class="profile-img">`;
        if (resetPhotoBtn) resetPhotoBtn.style.display = 'inline-flex';
    } else {
        // Use default photo
        profilePreview.innerHTML = `<img src="${DEFAULT_PHOTO}" alt="Lidetu Gebeye" class="profile-img" onerror="this.onerror=null; this.src=''; this.parentElement.innerHTML='<i class=\\'fas fa-user-circle\\'></i>';">`;
        if (resetPhotoBtn) resetPhotoBtn.style.display = 'none';
    }
}

// Add storage status indicator
function addStorageStatus() {
    // Remove existing status
    const existingStatus = document.querySelector('.storage-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    // Create new status
    const statusDiv = document.createElement('div');
    statusDiv.className = 'storage-status';
    
    const hasPhoto = localStorage.getItem('profilePhoto');
    
    if (hasPhoto) {
        statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> Profile photo saved permanently';
    } else {
        statusDiv.innerHTML = '<i class="fas fa-info-circle"></i> Using default photo';
    }
    
    // Add after upload container
    const uploadContainer = document.querySelector('.image-upload-container');
    if (uploadContainer) {
        uploadContainer.appendChild(statusDiv);
    }
}

// Handle photo upload
if (photoUpload) {
    photoUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // Check file size (limit to 2MB)
            if (file.size > 2 * 1024 * 1024) {
                showNotification('Please upload an image smaller than 2MB', 'error');
                return;
            }
            
            // Check file type
            if (!file.type.match('image.*')) {
                showNotification('Please upload an image file', 'error');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const imageData = e.target.result;
                
                // Save to localStorage
                localStorage.setItem('profilePhoto', imageData);
                
                // Update preview
                profilePreview.innerHTML = `<img src="${imageData}" alt="Profile Photo" class="profile-img">`;
                
                // Show reset button
                if (resetPhotoBtn) {
                    resetPhotoBtn.style.display = 'inline-flex';
                }
                
                // Update storage status
                addStorageStatus();
                
                // Show success notification
                showNotification('Photo uploaded and saved permanently!', 'success');
            };
            
            reader.readAsDataURL(file);
        }
    });
}

// Reset photo to default
if (resetPhotoBtn) {
    resetPhotoBtn.addEventListener('click', function() {
        // Remove from localStorage
        localStorage.removeItem('profilePhoto');
        
        // Reset to default photo
        profilePreview.innerHTML = `<img src="${DEFAULT_PHOTO}" alt="Lidetu Gebeye" class="profile-img" onerror="this.onerror=null; this.src=''; this.parentElement.innerHTML='<i class=\\'fas fa-user-circle\\'></i>';">`;
        
        // Hide reset button
        resetPhotoBtn.style.display = 'none';
        
        // Clear file input
        if (photoUpload) {
            photoUpload.value = '';
        }
        
        // Update storage status
        addStorageStatus();
        
        // Show notification
        showNotification('Reset to default photo', 'info');
    });
}

// Show notification function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 136, 0.95)' : 'rgba(255, 68, 68, 0.95)'};
        color: ${type === 'success' ? '#000000' : '#ffffff'};
        padding: 0.8rem 1.5rem;
        border-radius: 4px;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        z-index: 9999;
        animation: slideInLeft 0.3s ease;
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        border-left: 4px solid ${type === 'success' ? '#000000' : '#ffffff'};
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutLeft 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 0 20px var(--green-glow)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.backgroundColor = 'var(--pure-black)';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = 'none';
    }
});

// ===== ACTIVE LINK HIGHLIGHTING =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100; // Offset for navbar
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL ANIMATION OBSERVER =====
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add special animation for timeline items
            if (entry.target.classList.contains('csharp-item')) {
                entry.target.style.animation = 'fadeInUp 0.6s ease';
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card, .csharp-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===== PARALLAX EFFECT ON HERO =====
const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
    });
}

// ===== UPDATE FOOTER YEAR =====
function updateFooterYear() {
    const yearElement = document.querySelector('.footer p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace(/2024/g, currentYear);
    }
}

// ===== FORM SUBMIT HANDLING =====
const contactForm = document.querySelector('form[action*="formsubmit"]');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        const submitBtn = this.querySelector('.send-btn');
        if (submitBtn) {
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
        }
        
        // FormSubmit will handle the rest
        // Button will be re-enabled when page redirects to thank-you page
    });
}

// ===== ADD ANIMATION KEYFRAMES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInLeft {
        from {
            transform: translateX(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutLeft {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(-100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .storage-status {
        margin-top: 0.8rem;
        font-size: 0.75rem;
        color: var(--text-gray);
        display: flex;
        align-items: center;
        gap: 0.3rem;
        justify-content: center;
    }
    
    .storage-status i {
        color: var(--primary-green);
        font-size: 0.7rem;
    }
    
    .profile-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
    }
    
    .fa-spinner {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;

document.head.appendChild(style);

// ===== PRELOADER (Optional) =====
window.addEventListener('load', function() {
    // Fade in body content
    document.body.style.opacity = '1';
    
    // Preloader removal if you have one
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// ===== ERROR HANDLING FOR IMAGES =====
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Image failed to load:', e.target.src);
        // Handle image load errors gracefully
        e.target.style.display = 'none';
        const parent = e.target.parentElement;
        if (parent && parent.classList.contains('image-preview')) {
            parent.innerHTML = '<i class="fas fa-user-circle"></i>';
        }
    }
}, true);

// ===== RESPONSIVE ADJUSTMENTS =====
function handleResize() {
    // Close mobile menu on resize if open
    if (window.innerWidth > 768) {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    }
}

window.addEventListener('resize', handleResize);

// ===== TOUCH DEVICE OPTIMIZATION =====
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// ===== LAZY LOADING FOR IMAGES =====
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.loading = 'lazy';
    });
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🚀 LIDETU GEBEYE Portfolio', 'font-size: 20px; color: #00ff88; font-weight: bold;');
console.log('%c📍 Full Stack Developer & Video Editor', 'font-size: 14px; color: #ffffff;');
console.log('%c📧 lidetugebeye1212@gmail.com', 'font-size: 14px; color: #ffffff;');

// ===== EXPORT FOR MODULE USE (if needed) =====
// This is optional and only needed if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        textArray,
        typingDelay,
        erasingDelay,
        newTextDelay
    };
}
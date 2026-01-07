// ============================================
// BOOKING PAGE JAVASCRIPT
// ============================================

// Smooth scroll to scheduler section
function openScheduler(sessionType) {
    // Log the session type for analytics (optional)
    console.log('Booking session type:', sessionType);
    
    // Scroll to scheduler section
    const schedulerSection = document.getElementById('scheduler-section');
    if (schedulerSection) {
        schedulerSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // If you have different Calendly links for different session types,
    // you can dynamically load them here
    // Example:
    // const calendlyUrls = {
    //     'quick-chat': 'https://calendly.com/yourname/15min',
    //     'deep-dive': 'https://calendly.com/yourname/45min',
    //     'emergency': 'https://calendly.com/yourname/emergency'
    // };
    // loadCalendly(calendlyUrls[sessionType]);
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
});


// ============================================
// BOOKING FORM JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // File upload display
    const fileInput = document.getElementById('game-build');
    const fileNameDisplay = document.querySelector('.file-name-display');
    
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            if (e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                const fileSize = (e.target.files[0].size / (1024 * 1024)).toFixed(2);
                
                fileNameDisplay.textContent = `Selected: ${fileName} (${fileSize} MB)`;
                fileNameDisplay.classList.add('active');
            } else {
                fileNameDisplay.textContent = '';
                fileNameDisplay.classList.remove('active');
            }
        });
    }
    
    // Form submission
    const bookingForm = document.getElementById('bookingForm');
    const formStatus = document.getElementById('formStatus');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(bookingForm);
            
            // Show loading state
            const submitBtn = bookingForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="btn-text">Submitting...</span>';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual backend submission)
            setTimeout(() => {
                // Success message
                formStatus.className = 'form-status success';
                formStatus.textContent = '✓ Booking request submitted successfully! We\'ll contact you within 24 hours to confirm your consultation time.';
                
                // Reset form
                bookingForm.reset();
                fileNameDisplay.textContent = '';
                fileNameDisplay.classList.remove('active');
                
                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Scroll to status message
                formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Hide message after 10 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 10000);
                
            }, 1500);
            
            // For actual implementation, use:
            /*
            fetch('your-backend-endpoint.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = data.message;
                    bookingForm.reset();
                } else {
                    formStatus.className = 'form-status error';
                    formStatus.textContent = data.message;
                }
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            })
            .catch(error => {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Error submitting form. Please try again.';
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
            */
        });
    }
    
    // Mobile menu toggle (if needed)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
});
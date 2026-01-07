// ============================================
// REVIEWS PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Review Form Submission
    const reviewForm = document.getElementById('reviewForm');
    const reviewFormStatus = document.getElementById('reviewFormStatus');
    
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(reviewForm);
            const reviewText = formData.get('review-text');
            
            // Validate review length
            if (reviewText.length < 50) {
                reviewFormStatus.className = 'form-status error';
                reviewFormStatus.textContent = '❌ Review must be at least 50 characters long.';
                return;
            }
            
            // Check if rating is selected
            const rating = formData.get('rating');
            if (!rating) {
                reviewFormStatus.className = 'form-status error';
                reviewFormStatus.textContent = '❌ Please select a star rating.';
                return;
            }
            
            // Show loading state
            const submitBtn = reviewForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="btn-text">Submitting...</span>';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual backend submission)
            setTimeout(() => {
                // Success message
                reviewFormStatus.className = 'form-status success';
                reviewFormStatus.textContent = '✓ Thank you for your review! We\'ll review it and publish it shortly.';
                
                // Reset form
                reviewForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Scroll to status message
                reviewFormStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Hide message after 10 seconds
                setTimeout(() => {
                    reviewFormStatus.style.display = 'none';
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
                    reviewFormStatus.className = 'form-status success';
                    reviewFormStatus.textContent = data.message;
                    reviewForm.reset();
                } else {
                    reviewFormStatus.className = 'form-status error';
                    reviewFormStatus.textContent = data.message;
                }
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            })
            .catch(error => {
                reviewFormStatus.className = 'form-status error';
                reviewFormStatus.textContent = 'Error submitting review. Please try again.';
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
            */
        });
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
});
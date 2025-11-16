document.addEventListener('DOMContentLoaded', function() {
    const enrollBtns = document.querySelectorAll('.enroll-btn');
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');
    const categoryCards = document.querySelectorAll('.category-card');
    const courseCards = document.querySelectorAll('.course-card');
    
    enrollBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const originalText = this.textContent;
            this.textContent = 'Enrolling...';
            this.style.opacity = '0.7';
            
            setTimeout(() => {
                this.textContent = 'Enrolled! ✓';
                this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                    this.style.opacity = '1';
                }, 2000);
            }, 1000);
        });
    });
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = searchInput.value;
        if (searchTerm.trim()) {
            console.log('Searching for:', searchTerm);
            this.textContent = 'Searching...';
            setTimeout(() => {
                this.textContent = 'Search';
                alert(`Found courses for: ${searchTerm}`);
            }, 1000);
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('h3').textContent;
            alert(`Browsing ${category} courses`);
        });
    });
    
    courseCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('enroll-btn')) {
                const courseTitle = this.querySelector('h3').textContent;
                console.log('Viewing course:', courseTitle);
            }
        });
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.course-card, .category-card, .instructor-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
    
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', function() {
        alert('Welcome to Acadewise! Sign up to start learning today.');
    });
});

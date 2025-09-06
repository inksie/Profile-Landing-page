document.addEventListener('DOMContentLoaded', function() {
    //pra sa mobile kahit sira
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    //smut scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    
//pangit ayusin ko pa pop up
    const contactBtn = document.getElementById('contact-btn');
    contactBtn.addEventListener('click', function() {
        alert('Hello! Thanks for reaching out. You can contact me at tamanoliannedale@gmail.com');
    });
    
document.getElementById("color-change-btn").addEventListener("click", function () {
    const body = document.body;

    // cycle to white → black → lightblue
    if (body.style.color === "white") {
        body.style.color = "black";
    } else if (body.style.color === "black") {
        body.style.color = "lightblue";
    } else {
        body.style.color = "white";
    }
});


    
    // animation for timeline items
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // observe timeline item
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
});
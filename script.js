document.addEventListener('DOMContentLoaded', () => {
    
    // Gallery Filter Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active status from current active button
            document.querySelector('.tab-btn.active').classList.remove('active');
            // Add active status to clicked button
            button.classList.add('active');

            const selectedFilter = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (selectedFilter === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    if (item.classList.contains(selectedFilter)) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                }
            });
        });
    });

    // Smooth scroll offset adjustment for sticky header
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if(targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
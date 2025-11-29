document.addEventListener('DOMContentLoaded', () => {
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.close-btn');

    lightboxTriggers.forEach(card => {
        card.addEventListener('click', () => {
            const imgElement = card.querySelector('.passion-photo');
            
            const largeSrc = imgElement.getAttribute('data-large-src');
            
            const captionText = card.querySelector('h3').textContent; 

            lightboxImg.src = largeSrc;
            lightboxImg.alt = captionText; 
            
            lightboxCaption.textContent = captionText;

            lightbox.style.display = 'flex'; 
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) { 
            lightbox.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.style.display === 'flex') {
            lightbox.style.display = 'none';
        }
    });
});
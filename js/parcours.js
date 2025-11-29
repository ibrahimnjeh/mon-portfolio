document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    const closeModalBtn = document.querySelector(".close-btn");

    window.openModal = function(imageSrc) {
        modal.style.display = "block";
        modalImg.src = imageSrc;
    }

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' || event.key === 'Esc') {
            modal.style.display = "none";
        }
    });
});
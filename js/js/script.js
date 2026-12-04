// Welcome message
console.log("Welcome to High Achievement School of Zanzibar!");

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".hero-slide");

    if (slides.length === 0) {
        console.log("No slideshow images found.");
        return;
    }

    let currentSlide = 0;

    setInterval(function () {

        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

        console.log("Showing slide:", currentSlide + 1);

    }, 5000);

});

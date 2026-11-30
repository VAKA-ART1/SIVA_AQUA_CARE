
document.addEventListener("DOMContentLoaded", function () {

    // Automatically update copyright year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for review button
    const reviewLink = document.querySelector(".hero-btn");

    if (reviewLink) {
        reviewLink.addEventListener("click", function (event) {
            event.preventDefault();

            const reviews = document.querySelector("#reviews");

            if (reviews) {
                reviews.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    }

});

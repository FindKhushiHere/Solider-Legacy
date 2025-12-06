// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");
    const scrollContainer = scrollToTopBtn.parentElement;

    // Add a tooltip for the button
    scrollToTopBtn.setAttribute("title", "Scroll to top");

    // Function to show the button with fade-in effect
    function showButton() {
        scrollContainer.style.display = "block";
        scrollContainer.style.opacity = "0";
        setTimeout(() => {
            scrollContainer.style.opacity = "1";
            scrollContainer.style.transition = "opacity 0.3s ease-in-out";
        }, 10);
    }

    // Function to hide the button with fade-out effect
    function hideButton() {
        scrollContainer.style.opacity = "0";
        setTimeout(() => {
            scrollContainer.style.display = "none";
        }, 300);
    }

    // Toggle the button visibility on scroll
    window.addEventListener("scroll", function () {
        if (window.scrollY > 200) {
            if (scrollContainer.style.display !== "block") {
                showButton();
            }
        } else {
            if (scrollContainer.style.display === "block") {
                hideButton();
            }
        }
    });

    // Smooth scroll to top on button click
    scrollToTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });

    // Add hover effects for button interaction
    scrollToTopBtn.addEventListener("mouseover", function () {
        scrollToTopBtn.style.transform = "scale(1.2)";
        scrollToTopBtn.style.transition = "transform 0.2s ease-in-out";
    });

    scrollToTopBtn.addEventListener("mouseout", function () {
        scrollToTopBtn.style.transform = "scale(1)";
    });

    // Initialize button as hidden
    hideButton();
});

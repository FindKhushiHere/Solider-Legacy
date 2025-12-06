// Smooth scroll to top functionality
function smoothScrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Scroll to top button visibility
const scrollButton = document.createElement("button");
scrollButton.textContent = "↑ Scroll to Top";
scrollButton.style.position = "fixed";
scrollButton.style.bottom = "30px";
scrollButton.style.right = "30px";
scrollButton.style.padding = "10px 15px";
scrollButton.style.fontSize = "16px";
scrollButton.style.backgroundColor = "#00221c";
scrollButton.style.color = "white";
scrollButton.style.border = "none";
scrollButton.style.borderRadius = "5px";
scrollButton.style.display = "none";
scrollButton.style.cursor = "pointer";
scrollButton.style.transition = "opacity 0.3s ease";

// Append the button to the body
document.body.appendChild(scrollButton);

// Show or hide the scroll-to-top button based on scroll position
window.addEventListener("scroll", () => {
    if (document.documentElement.scrollTop > 300) {
        scrollButton.style.display = "block";
    } else {
        scrollButton.style.display = "none";
    }
});

// Scroll to top when the button is clicked
scrollButton.addEventListener("click", smoothScrollToTop);

// Smooth scrolling effect for anchor links
const links = document.querySelectorAll("a");
links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    });
});

// Example of an interactive element: Hover effect on story cards
document.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
    });
});

// Handle form submission (Example)
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();  // Prevent default form submission
        alert("Your form has been submitted successfully! We'll get back to you soon.");
        form.reset();  // Reset the form after submission
    });
}

// JavaScript for Interactive Features and Smooth Scroll
document.addEventListener("DOMContentLoaded", () => {
    // Smooth Scroll for Navigation Links
    const navLinks = document.querySelectorAll("header nav ul li a");
    
    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();  // Prevent default link behavior
            const targetId = link.getAttribute("href").substring(1);  // Get the target section's ID
            const targetSection = document.getElementById(targetId);
            window.scrollTo({
                top: targetSection.offsetTop - 50,  // Adjust scroll position with an offset
                behavior: "smooth"
            });
        });
    });

    // Tribute Wall - Show thank you message after posting a tribute
    const tributeForm = document.querySelector("#tribute form");
    const tributeMessage = document.querySelector("#tribute form textarea");

    tributeForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (tributeMessage.value.trim() !== "") {
            alert("Thank you for your tribute. Your message has been posted.");
            tributeMessage.value = ""; // Clear the text area after submission
        } else {
            alert("Please enter a message before submitting.");
        }
    });

    // Timeline Hover Effect - Show more details on hover
    const timelineItems = document.querySelectorAll(".timeline-item");

    timelineItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            item.style.backgroundColor = "#00221c";  // Highlight on hover
        });
        item.addEventListener("mouseleave", () => {
            item.style.backgroundColor = "#00221c";  // Revert background color
        });
    });

    // Gallery Modal for Larger Images
    const galleryItems = document.querySelectorAll(".gallery-item img");
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeModal = document.querySelector(".close");

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = item.src;
        });
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Close the modal when clicking outside the image
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});

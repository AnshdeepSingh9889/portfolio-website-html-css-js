const timelineCards =
document.querySelectorAll(".timeline-content");

timelineCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-5px)";
        card.style.transition = "0.3s";
        card.style.boxShadow =
        "0 15px 30px rgba(59,130,246,0.25)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";
        card.style.boxShadow = "none";

    });

});
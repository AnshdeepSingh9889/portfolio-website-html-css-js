window.addEventListener("load", () => {

    const bars =
    document.querySelectorAll(".progress-fill");

    bars.forEach(bar => {

        const width =
        bar.classList.contains("html") ? "90%" :

        bar.classList.contains("css") ? "85%" :

        bar.classList.contains("js") ? "80%" :

        bar.classList.contains("react") ? "75%" :

        bar.classList.contains("next") ? "70%" :

        "70%";

        bar.style.width = width;

    });

});
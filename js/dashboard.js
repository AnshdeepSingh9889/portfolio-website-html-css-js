// Login Protection

if(
    localStorage.getItem("isLoggedIn")
    !== "true"
){
    window.location.href =
    "login.html";
}

// Navigation

function showSection(sectionId){

    const sections =
    document.querySelectorAll(
        ".content-section"
    );

    sections.forEach(section => {

        section.classList.add("hidden");

    });

    document
    .getElementById(sectionId)
    .classList.remove("hidden");
}

// Logout

function logout(){

    localStorage.removeItem(
        "isLoggedIn"
    );

    window.location.href =
    "login.html";
}
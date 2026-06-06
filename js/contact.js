const form =
document.getElementById("contactForm");

const successMessage =
document.getElementById("successMessage");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const subject =
    document.getElementById("subject").value.trim();

    const message =
    document.getElementById("message").value.trim();

    if(
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ){
        alert("Please fill all fields");
        return;
    }

    successMessage.innerHTML =
    "✅ Message Sent Successfully!";

    successMessage.style.color =
    "#22c55e";

    form.reset();

});
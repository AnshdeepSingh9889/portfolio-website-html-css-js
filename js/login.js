const loginForm =
document.getElementById("loginForm");

const message =
document.getElementById("message");

loginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    if(
        email === "admin@gmail.com" &&
        password === "admin123"
    ){

        message.innerHTML =
        "Login Successful";

        message.style.color =
        "#22c55e";

        setTimeout(()=>{

            window.location.href =
            "dashboard.html";

        },1000);

    }else{

        message.innerHTML =
        "Invalid Credentials";

        message.style.color =
        "#ef4444";
    }

});
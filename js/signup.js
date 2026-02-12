let p1 = document.querySelector("#p1");
let p2 = document.querySelector("#p2");
let msg = document.querySelector("#msg");
let form = document.querySelector("#form");
let email = document.querySelector("#email");
let n = document.querySelector("#fname");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (n.value !== "" && email.value !== "") {

        if (p1.value === p2.value && p1.value !== "") {

            // save username
            localStorage.setItem("uname", n.value);

            // redirect
            window.location.href = "pages/home.html";

        } else {
            msg.style.color = "red";
            msg.textContent = "Please enter correct password";
        }

    } else {
        msg.style.color = "red";
        msg.textContent = "Enter First Name and Email";
    }
});

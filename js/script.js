let nextbtn = document.querySelector("#n");
let email = document.querySelector("#Email");
let pwd = document.querySelector("#password");

nextbtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (email.value !== "" && pwd.value !== "") {
        window.location.href = "pages/Home.html"; // ✅ FIXED
    } else {
        alert("please enter valid email and password");
    }
});

let crebtn = document.querySelector("#C");
crebtn.addEventListener("click", function () {
    window.location.href = "pages/newuser.html"; // ✅ FIXED
});

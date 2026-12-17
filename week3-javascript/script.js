// 1. Dark / Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "Light Mode";
    } else {
        themeBtn.innerText = "Dark Mode";
    }
});


// 2. Contact Form Validation
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email");
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("result");

    if (name === "" || email.value.trim() === "" || message === "") {
        result.innerText = "Please fill all fields!";
        result.style.color = "red";
    } else if (!email.checkValidity()) {
        result.innerText = "Please enter a valid email!";
        result.style.color = "red";
    } else {
        result.innerText = "Form submitted successfully!";
        result.style.color = "green";
        form.reset();
    }
});


// 3. Back-to-Top Button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

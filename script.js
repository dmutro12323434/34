const modal = document.querySelector("#modal");

const openButton = document.querySelector("#openModal");

const closeButton = document.querySelector("#closeModal");

const form = document.querySelector("#profileForm");


openButton.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeButton.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal){
        modal.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape"){
        modal.style.display = "none";
    }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("username").value; 
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    
    alert("Hello, " + username  + "!" + "Email: " + email + "Phone: " + phone);

    form.reset();

    modal.style.display = "none";
});
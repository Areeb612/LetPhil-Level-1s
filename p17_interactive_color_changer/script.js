// const buttons = document.getElementsByClassName("color-btn");
const buttons = document.querySelectorAll(".color-btn");

const resetButton = document.getElementById("reset");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        document.body.style.backgroundColor = button.getAttribute("data-color");
    });
});

resetButton.addEventListener("click", () => {
    document.body.style.backgroundColor = "white";
});
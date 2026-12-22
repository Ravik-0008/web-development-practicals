const helloButton = document.querySelector("#hello-button");
const helloMessage = document.querySelector("#hello-message");

helloButton.addEventListener("click", () => {
    helloMessage.textContent = "Thanks for visiting! I'm glad you're here.";
});

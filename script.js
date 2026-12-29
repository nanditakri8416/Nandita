
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

const scriptURL = "https://script.google.com/macros/s/AKfycbztV3OSjwrxCxnjjzxL8Uev4Jo4QPTBgfUMTjD5IBkkTpYyImusRkOeGxCEqjk-NMKR/exec";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    message.textContent = "Submitting...";

    try {
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(data)
        });

        message.textContent = "Registration submitted! Please check the Google Sheet.";
        form.reset();

    } catch (error) {
        message.textContent = "Something went wrong. Please try again.";
    }
});

form.addEventListener("reset", function() {
    message.textContent = "";
});

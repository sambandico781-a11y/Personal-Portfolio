document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("portfolio-form");
    const notificationBox = document.getElementById("notification-box");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault(); // Intercept page refreshing

            const submitButton = form.querySelector(".pulse-button");
            submitButton.textContent = "Processing Packet...";
            submitButton.style.opacity = "0.6";

            const formData = new FormData(form);
            const actionUrl = form.getAttribute("action");

            try {
                const response = await fetch(actionUrl, {
                    method: "POST",
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    form.style.display = "none";
                    notificationBox.style.display = "block";
                } else {
                    throw new Error("Server communication fault.");
                }
            } catch (err) {
                alert("Transmission failure. Check your formspree endpoint link.");
                submitButton.textContent = "Send to Sam Bandico";
                submitButton.style.opacity = "1";
            }
        });
    }
});
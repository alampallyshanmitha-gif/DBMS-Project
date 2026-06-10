const API = "http://localhost:5000";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    msg.innerText = "";

    try {
        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await res.text();  // IMPORTANT

        msg.innerText = data;

        if (data === "Login Successful") {
            localStorage.setItem("loggedIn", "true");

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);
        }

    } catch (err) {
        console.log(err);
        msg.innerText = "Server Error";
    }
});
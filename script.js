let patientCount = 0;

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.querySelector(".auth").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");
        document.getElementById("loginMsg").innerText = "";
        startVitals();
    } else {
        document.getElementById("loginMsg").innerText = "Invalid credentials";
    }
}

function startVitals() {
    setInterval(() => {
        document.getElementById("hr").innerText = random(60, 100);
        document.getElementById("spo2").innerText = random(94, 100);
        document.getElementById("temp").innerText = random(36, 38);
        document.getElementById("bp").innerText = random(110, 130) + "/" + random(70, 90);
    }, 2000);
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function addPatient() {
    const name = document.getElementById("pname").value;
    const age = document.getElementById("page").value;
    const condition = document.getElementById("pcondition").value;

    if (!name || !age || !condition) return;

    patientCount++;
    const row = `
        <tr>
            <td>${patientCount}</td>
            <td>${name}</td>
            <td>${age}</td>
            <td>${condition}</td>
            <td><button onclick="this.parentElement.parentElement.remove()">Delete</button></td>
        </tr>
    `;
    document.getElementById("patientTable").innerHTML += row;

    document.getElementById("pname").value = "";
    document.getElementById("page").value = "";
    document.getElementById("pcondition").value = "";
}

function sendMessage() {
    const msg = document.getElementById("message").value;
    if (!msg) return;

    const box = document.getElementById("chatBox");
    box.innerHTML += `<p><strong>Doctor:</strong> ${msg}</p>`;
    document.getElementById("message").value = "";
}
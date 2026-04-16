// DARK MODE
function toggleMode() {
    document.body.classList.toggle("dark");
}

// SCROLL
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// SEARCH DOCTOR
function searchDoctor(value) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(c => {
        c.style.display = c.innerText.toLowerCase().includes(value.toLowerCase())
        ? "block" : "none";
    });
}

// APPOINTMENT
function bookAppointment(e) {
    e.preventDefault();
    document.getElementById("msg").innerText =
        "✅ Appointment Booked Successfully!";
}

/* =========================
   🤖 AI CHATBOT LOGIC
========================= */

function sendMessage() {
    let input = document.getElementById("chatInput");
    let text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        addMessage(botReply(text), "bot");
    }, 500);
}

// Enter key support
function handleEnter(e) {
    if (e.key === "Enter") sendMessage();
}

// Add message
function addMessage(text, type) {
    let box = document.getElementById("chatBox");

    let msg = document.createElement("div");
    msg.classList.add("msg", type);
    msg.innerHTML = text;

    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
}

// AI LOGIC
function botReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("emergency")) {
        return "🚨 Emergency detected! Call 108 immediately.";
    }

    if (msg.includes("doctor")) {
        return "👨‍⚕️ You can search doctors or book appointment.";
    }

    if (msg.includes("appointment")) {
        return "📅 Use the booking form in Appointment section.";
    }

    if (msg.includes("fever")) {
        return "🤒 Visit General Physician Department.";
    }

    if (msg.includes("chest")) {
        return "❤️ This may be Cardiology related.";
    }

    if (msg.includes("hello")) {
        return "Hello 😊 How can I help you?";
    }

    return "🤖 I can help with doctors, booking, emergency & symptoms.";
}
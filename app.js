const form = document.querySelector("#commandForm");
const input = document.querySelector("#commandInput");
const messages = document.querySelector("#messages");
const coreButton = document.querySelector("#coreButton");
const modeLabel = document.querySelector("#modeLabel");
const greeting = document.querySelector("#greeting");
const subtext = document.querySelector("#subtext");

const hour = new Date().getHours();
greeting.textContent =
  hour < 12 ? "Good morning, sir." :
  hour < 18 ? "Good afternoon, sir." :
  "Good evening, sir.";

function addMessage(sender, text) {
  const message = document.createElement("div");
  message.className = `message ${sender === "YOU" ? "user" : "jarvis"}`;

  const label = document.createElement("span");
  label.textContent = sender;

  const body = document.createElement("p");
  body.textContent = text;

  message.append(label, body);
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

function respond(command) {
  const normalized = command.toLowerCase().trim();

  if (!normalized) return "Please state a command.";
  if (normalized.includes("time")) {
    return `The current time is ${new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    })}.`;
  }
  if (normalized.includes("date")) {
    return `Today is ${new Date().toLocaleDateString([], {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })}.`;
  }
  if (normalized.includes("system") || normalized.includes("status")) {
    return "All systems are operational. Network, interface, and core processes are nominal.";
  }
  if (normalized.includes("hello") || normalized.includes("hi")) {
    return "Hello, sir. JARVIS is ready.";
  }
  if (normalized.includes("who are you")) {
    return "I am JARVIS, an intelligent assistant interface.";
  }
  if (normalized.includes("open") && normalized.includes("github")) {
    window.open("https://github.com", "_blank", "noopener,noreferrer");
    return "Opening GitHub.";
  }
  if (normalized.includes("help")) {
    return "Try: system status, what time is it, today's date, or open GitHub.";
  }

  return "I am processing that request. For now, please try a local system command.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const command = input.value.trim();
  if (!command) return;

  addMessage("YOU", command);
  input.value = "";
  modeLabel.textContent = "PROCESSING";
  subtext.textContent = "Analyzing command...";
  coreButton.classList.add("active");

  window.setTimeout(() => {
    const reply = respond(command);
    addMessage("JARVIS", reply);
    modeLabel.textContent = "STANDBY";
    subtext.textContent = "Awaiting further instruction.";
    coreButton.classList.remove("active");
  }, 420);
});

coreButton.addEventListener("click", () => {
  modeLabel.textContent = "LISTENING";
  subtext.textContent = "Type a command into the console.";
  input.focus();
});

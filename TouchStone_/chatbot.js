const chatLog = document.getElementById("chatLog");
const userInput = document.getElementById("userInput");
const OPENAI_API_KEY = "REPLCE"; // Replace with your key

function appendMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add(sender);
  msgDiv.innerHTML = `<div class="message">${text}</div>`;
  chatLog.appendChild(msgDiv);
  chatLog.scrollTop = chatLog.scrollHeight;

  const storedChats = JSON.parse(localStorage.getItem("touchstone-chats") || "[]");
  storedChats.push({ sender, text });
  localStorage.setItem("touchstone-chats", JSON.stringify(storedChats));
}

// async function sendMessage() {
//   const userText = userInput.value.trim();
//   if (!userText) return;
//   appendMessage("user", userText);
//   userInput.value = "";

//   appendMessage("bot", "Typing...");

//   const proxyUrl = "https://cors-anywhere.herokuapp.com/";
//   const openaiUrl = "https://api.openai.com/v1/chat/completions";

//   try {
//     const response = await fetch(proxyUrl + openaiUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${OPENAI_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: "gpt-3.5-turbo",
//         messages: [{ role: "user", content: userText }],
//         temperature: 0.7
//       })
//     });

//     const data = await response.json();
//     const typingMsg = chatLog.querySelector(".bot .message:last-child");
//     if (typingMsg) typingMsg.remove();

//     if (data.choices && data.choices[0]) {
//       appendMessage("bot", data.choices[0].message.content);
//     } else {
//       appendMessage("bot", "Sorry, I couldn’t understand that.");
//     }

//   } catch (err) {
//     const typingMsg = chatLog.querySelector(".bot .message:last-child");
//     if (typingMsg) typingMsg.remove();
//     appendMessage("bot", "Oops! Something went wrong. Please try again later.");
//     console.error("API Error:", err);
//   }
// }


async function sendMessage() {
  const userText = userInput.value.trim();
  if (!userText) return;
  appendMessage("user", userText);
  userInput.value = "";

  appendMessage("bot", "Typing...");

  // Simulate AI reply
  setTimeout(() => {
    const typingMsg = chatLog.querySelector(".bot .message:last-child");
    if (typingMsg) typingMsg.remove();

    const fakeReplies = [
      "🌸 I'm here for you, lovely. Take a deep breath.",
      "💖 You’re stronger than you think!",
      "✨ Sending you calm and cozy vibes.",
      "🌈 Let’s focus on what makes you smile today."
    ];
    const randomReply = fakeReplies[Math.floor(Math.random() * fakeReplies.length)];
    appendMessage("bot", randomReply);
  }, 1000);
}


// Load chat history
window.onload = () => {
  const storedChats = JSON.parse(localStorage.getItem("touchstone-chats") || "[]");
  storedChats.forEach(({ sender, text }) => appendMessage(sender, text));
};

userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Speech-to-Text (Optional)
if ('webkitSpeechRecognition' in window) {
  const recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;

  const micBtn = document.createElement('button');
  micBtn.textContent = '🎤';
  micBtn.style.marginLeft = '0.5rem';
  micBtn.style.borderRadius = '9999px';
  micBtn.style.border = 'none';
  micBtn.style.padding = '0.5rem';
  micBtn.style.backgroundColor = '#f06292';
  micBtn.style.color = 'white';
  micBtn.style.cursor = 'pointer';
  document.querySelector('.chat-input').appendChild(micBtn);

  micBtn.onclick = () => {
    recognition.start();
  };

  recognition.onresult = function(event) {
    userInput.value = event.results[0][0].transcript;
    sendMessage();
  };

  recognition.onerror = function(event) {
    console.error('Speech recognition error:', event.error);
  };
} else {
  console.log("Speech Recognition not supported in this browser.");
}

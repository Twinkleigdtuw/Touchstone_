const startMic = document.getElementById('startMic');
const diaryText = document.getElementById('diaryText');
const saveBtn = document.getElementById('saveBtn');
const mediaInput = document.getElementById('mediaInput');
const mediaPreview = document.getElementById('mediaPreview');
let filesToUpload = [];

// Speech-to-text
startMic.onclick = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser. Use Google Chrome on Desktop.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    diaryText.value += ' ' + transcript;
  };

  recognition.onerror = (event) => {
    alert("Speech recognition error: " + event.error);
  };

  recognition.start();
};

// File uploads preview
mediaInput.onchange = () => {
  filesToUpload = Array.from(mediaInput.files);
  mediaPreview.innerHTML = '';

  filesToUpload.forEach(file => {
    const url = URL.createObjectURL(file);
    if (file.type.startsWith('image')) {
      mediaPreview.innerHTML += `<img src="${url}" />`;
    } else if (file.type.startsWith('video')) {
      mediaPreview.innerHTML += `<video src="${url}" controls></video>`;
    }
  });
};

// Save to IPFS (via local backend)
saveBtn.onclick = async () => {
  const formData = new FormData();
  formData.append("text", diaryText.value);
  filesToUpload.forEach(file => formData.append("file", file));

  try {
    const res = await fetch("http://localhost:3001/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    if (data.success) {
      alert("Saved to IPFS! CID: " + data.cid);
      console.log("CID:", data.cid);
    } else {
      alert("Error saving: " + data.error);
    }
  } catch (err) {
    console.error("Upload failed:", err);
    alert("Upload failed: " + err.message);
  }
};

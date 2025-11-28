// Check for browser support
if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
  alert('Your browser does not support speech recognition. Please use Chrome or Edge.');
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = 'en-US';

const synth = window.speechSynthesis;

const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const outputDiv = document.getElementById('output');

let isListening = false;

startBtn.addEventListener('click', () => {
  recognition.start();
  startBtn.disabled = true;
  stopBtn.disabled = false;
  outputDiv.textContent = 'Listening... Speak your question.';
  isListening = true;
});

stopBtn.addEventListener('click', () => {
  recognition.stop();
  startBtn.disabled = false;
  stopBtn.disabled = true;
  outputDiv.textContent = 'Stopped listening.';
  isListening = false;
});

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  outputDiv.textContent = `You said: "${transcript}"`;
  isListening = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;

  // Send to backend
  fetch('/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ question: transcript })
  })
  .then(response => response.json())
  .then(data => {
    if (data.error) {
      outputDiv.textContent = `Error: ${data.error}`;
    } else {
      outputDiv.textContent = `Response: ${data.answer}`;
      // Speak the response
      const utterance = new SpeechSynthesisUtterance(data.answer);
      synth.speak(utterance);
    }
  })
  .catch(error => {
    console.error('Error:', error);
    outputDiv.textContent = 'Error communicating with server.';
  });
};

recognition.onerror = (event) => {
  outputDiv.textContent = `Error: ${event.error}`;
  isListening = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;
};

recognition.onend = () => {
  if (isListening) {
    isListening = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    outputDiv.textContent = 'Stopped listening.';
  }
};

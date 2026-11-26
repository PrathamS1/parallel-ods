// DOM elements by ID: model-select, new-session-btn, chat-input, send-btn, stop-btn, message-bubbles, welcome-card
const modelSelect = document.querySelector('#model-select'); // Model dropdown selector
const newSessionBtn = document.querySelector('#new-session-btn'); // New session button
const chatInput = document.querySelector('#chat-input'); // Chat input field
const sendBtn = document.querySelector('#send-btn'); // Send message button
const stopBtn = document.querySelector('#stop-btn'); // Stop stream button
const messageBubbles = document.querySelector('.message-bubbles'); // Container for message bubbles
const welcomeCard = document.querySelector('.welcome-card'); // Welcome card element
let abortController = null;

function sendMessage() {
  const inputText = chatInput.value.trim();

  if (!inputText) {
    return; // Nothing to send
  }

  // Hide the welcome card if it exists
  if (welcomeCard) {
    welcomeCard.style.display = 'none';
  }

  // Create a user bubble element with user text and append to the container
  const messageUser = document.createElement('div');
  messageUser.className = 'message-user';
  messageUser.textContent = inputText;

  messageBubbles.appendChild(messageUser);

  // Create an assistant bubble element with empty text and append to the container
  const messageAssistant = document.createElement('div');
  messageAssistant.className = 'message-assistant';
  messageAssistant.textContent = '';

  messageBubbles.appendChild(messageAssistant);

  // Clear chat input value after sending
  chatInput.value = '';

  // Create a new AbortController instance and set it to abortController
  abortController = new AbortController();

  // Call ParallelAPI.sendMessage passing model, messages array with role user and content user text,
  // a chunk callback that appends incoming text to the assistant bubble, and an onDone callback that resets the abort controller variable to null
  ParallelAPI.sendMessage({
    model: modelSelect.value,
    messages: [{ role: 'user', content: inputText }],
    onChunk: (text) => {
      if (messageAssistant) {
        messageAssistant.textContent += text; // Append incoming text to the assistant bubble
      }
    },
    onDone: () => {
      // Reset the abort controller variable to null when stream completes successfully
      abortController = null;
    }
  });

}

// Event listeners attached after sendMessage function closes:
sendBtn.addEventListener('click', sendMessage);

chatInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault(); // Prevent default Enter behavior
    sendMessage();
  }
});

stopBtn.addEventListener('click', () => {
  if (abortController) {
    abortController.abort(); // Abort the current request and clear the controller reference
    abortController = null; // Clear the abort controller reference
  }
});

newSessionBtn.addEventListener('click', () => {
  if (messageUser) {
    messageUser.remove(); // Remove all message bubbles and reset state
  }

  chatInput.value = ''; // Clear input

  if (welcomeCard) {
    welcomeCard.style.display = 'block'; // Show welcome card
  } else {
    welcomeCard.style.display = 'none'; // Hide welcome card if it was shown before
  }
});

// Call ParallelAPI.fetchModels at the bottom to populate the model dropdown with option elements for each returned model
fetchModels().then((models) => {
  if (models.length > 0) {
    const options = models.map((modelId, index) => {
      return new Option(modelId, index);
    });

    // Clear the model-select element and append new option elements for each model name
    modelSelect.innerHTML = '';
    modelSelect.add(...options);
  } else {
    console.warn('No models available in ParallelAPI');
  }
});

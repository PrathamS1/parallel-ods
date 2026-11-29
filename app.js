const modelSelect = document.getElementById('model-select');
const newSessionBtn = document.getElementById('new-session-btn');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const stopBtn = document.getElementById('stop-btn');
const apiUrlInput = document.getElementById('api-url-input');
const saveApiBtn = document.getElementById('save-api-btn');
const previewBanner = document.getElementById('preview-banner');
const copyCmdBtn = document.getElementById('copy-cmd-btn');
const messageBubbles = document.querySelector('.message-bubbles');
const welcomeCard = document.querySelector('.welcome-card');

let abortController;

function renderMarkdown(text) {
  if (typeof marked !== 'undefined') {
    return marked.parse(text);
  } else {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

function loadModels() {
  ParallelAPI.fetchModels().then((models) => {
    if (models && models.length > 0) {
      modelSelect.innerHTML = '';
      models.forEach((model) => {
        const option = document.createElement('option');
        option.value = model;
        option.textContent = model;
        modelSelect.appendChild(option);
      });

      previewBanner.style.display = 'none';

    } else {
      previewBanner.style.display = 'flex';

    }
  }).catch((error) => {
    console.error('Failed to fetch models:', error);
    previewBanner.style.display = 'flex';

  });
}

function sendMessage() {
  const text = chatInput.value.trim();

  if (text === '') {
    return;
  }

  if (welcomeCard) {
    welcomeCard.style.display = 'none';
  }

  const userMessageDiv = document.createElement('div');
  userMessageDiv.className = 'message-user';
  userMessageDiv.textContent = text;
  messageBubbles.appendChild(userMessageDiv);

  const assistantMessageDiv = document.createElement('div');
  assistantMessageDiv.className = 'message-assistant';
  assistantMessageDiv.textContent = 'Thinking...';
  messageBubbles.appendChild(assistantMessageDiv);

  chatInput.value = '';
  messageBubbles.scrollTop = messageBubbles.scrollHeight;

  abortController = new AbortController();

  ParallelAPI.sendMessage({
    model: modelSelect.value,
    messages: [{ role: 'user', content: text }],
    signal: abortController.signal,
    onChunk: (reply) => {
      assistantMessageDiv.innerHTML = renderMarkdown(reply);
      messageBubbles.scrollTop = messageBubbles.scrollHeight;
    },
    onDone: () => {
      abortController = null;
    }
  });

}

sendBtn.addEventListener('click', sendMessage);

chatInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    sendMessage();
    event.preventDefault();
  }

});

stopBtn.addEventListener('click', function() {
  if (abortController !== null) {
    abortController.abort();
    abortController = null;
  }

});

newSessionBtn.addEventListener('click', function() {
  messageBubbles.innerHTML = '';
  chatInput.value = '';

  if (welcomeCard) {
    welcomeCard.style.display = 'block';
  }

});

saveApiBtn.addEventListener('click', function() {
  ParallelAPI.setBaseUrl(apiUrlInput.value);
  apiUrlInput.value = ParallelAPI.getBaseUrl();
  loadModels();

});

copyCmdBtn.addEventListener('click', function() {
  navigator.clipboard.writeText('python3 -m http.server 5500').then(() => {
    copyCmdBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyCmdBtn.textContent = 'Copy Command';
    }, 2000);

  }).catch((error) => {
    console.error('Failed to copy:', error);

  });

});

if (apiUrlInput) {
  apiUrlInput.value = ParallelAPI.getBaseUrl();
  loadModels();


}
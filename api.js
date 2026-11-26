// CommonJS entry point for Node.js environments (only if running in Node)

// Default base url variable pointing to local port 11434
const BASE_URL = 'http://localhost:11434';

// Fetch from the health endpoint on port 11434 and return whether status is ok
async function checkHealth() {
  try {
    const response = await fetch(`${BASE_URL}/health`, { method: 'GET' });

    if (response.ok) {
      return true; // Status is ok
    } else {
      return false; // Status is not ok
    }
  } catch (error) {
    return false; // Error occurred, health check failed or unavailable
  }
}

// Fetch models from the v1 models endpoint on port 11434 and extract model ids into an array of strings
async function fetchModels() {
  try {
    const response = await fetch(`${BASE_URL}/v1/models`, { method: 'GET' });

    if (response.ok) {
      const data = await response.json();
      return data.data.map((model) => model.id);
    } else {
      return []; // Error occurred, no models available or failed to fetch from v1/models endpoint
    }

  } catch (error) {
    return []; // Error occurred, no models available or failed to fetch from v1/models endpoint
  }
}

// Streaming POST fetch to the v1 chat completions endpoint on port 11434 using options.model, options.messages, and stream set to false
async function sendMessage(options, onChunk, onDone) {
  const headers = { 'Content-Type': 'application/json' };
  const body = JSON.stringify({ model: options.model, messages: options.messages, stream: false });

  try {
    const response = await fetch(`${BASE_URL}/v1/chat/completions`, { method: 'POST', headers, body, signal: options.signal });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response with JSON
    const parsedResponse = await response.json();
    const content = parsedResponse.choices && parsedResponse.choices[0] && parsedResponse.choices[0].message && parsedResponse.choices[0].message.content ?
      parsedResponse.choices[0].message.content : '';

    if (onChunk) {
      onChunk(content); // Send each text chunk to the onChunk callback
    }

    if (onDone) {
      onDone(); // Call onDone callback when stream completes
    }

    if (options.onChunk) {
      options.onChunk(content); // Call onChunk callback from options
    }

    if (options.onDone) {
      options.onDone(); // Call onDone callback from options
    }

  } catch (error) {
    console.error('Failed to send message via API, using fallback from local state');

    throw new Error('Failed to send message via API, using fallback from local state');

  } finally {
    // Close the function after sending all chunks and closing the stream
    if (onDone) {
      onDone(); // Call onDone callback when stream completes
    }
  }
}

// Export functions for module usage and testing at the bottom of the file at window.ParallelAPI
window.ParallelAPI = { checkHealth, fetchModels, sendMessage };

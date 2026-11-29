const BASE_URL = 'http://localhost:11434';

function getBaseUrl() {
  const api = window.location.search.split('?')[0]; // Check URLSearchParams on window.location.search for the api parameter; otherwise check localStorage.getItem for parallel-ods-api-url; otherwise return BASE_URL
  if (api) {
    return api;
  } else {
    const stored = localStorage.getItem('parallel-ods-api-url'); // Close getBaseUrl with a closing curly brace.
    if (stored) {
      return stored;
    } else {
      return BASE_URL;
    }
  }
}

function setBaseUrl(url) { // Define function setBaseUrl(url): declare let cleaned = url.trim(). While cleaned ends with a forward slash, remove the trailing slash. If cleaned is empty, call localStorage.removeItem for parallel-ods-api-url; otherwise call localStorage.setItem for parallel-ods-api-url with cleaned. Return getBaseUrl().
  let cleaned = url.trim(); // While cleaned ends with a forward slash, remove the trailing slash.
  while (cleaned.endsWith('/')) { // If cleaned is empty, call localStorage.removeItem for parallel-ods-api-url; otherwise call localStorage.setItem for parallel-ods-api-url with cleaned.
    cleaned = cleaned.slice(0, -1);
  } // If cleaned is empty, call localStorage.removeItem for parallel-ods-api-url; otherwise call localStorage.setItem for parallel-ods-api-url with cleaned. Return getBaseUrl().
  if (cleaned === '') { // If cleaned is empty, call localStorage.removeItem for parallel-ods-api-url; otherwise call localStorage.setItem for parallel-ods-api-url with cleaned.
    localStorage.removeItem('parallel-ods-api-url');
  } else { // Otherwise call localStorage.setItem for parallel-ods-api-url with cleaned. Return getBaseUrl().
    return getBaseUrl();
  }
}

async function checkHealth() { // Define async function checkHealth: fetch getBaseUrl() plus slash health inside try-catch and return response.ok, or false on error.
  try { // Fetch getBaseUrl() plus slash health inside try-catch and return response.ok, or false on error.
    const response = await fetch(getBaseUrl() + '/health'); // Fetch getBaseUrl() plus slash health inside try-catch and return response.ok, or false on error.
    if (response.ok) { // Return response.ok, or false on error.
      return true;
    } else { // Return response.ok, or false on error.
      return false;
    }
  } catch (error) { // Fetch getBaseUrl() plus slash health inside try-catch and return response.ok, or false on error.
    return false; // Fetch getBaseUrl() plus slash health inside try-catch and return response.ok, or false on error.
  }
}

async function fetchModels() { // Define async function fetchModels: fetch getBaseUrl() plus slash v1 slash models inside try-catch. If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
  try { // Fetch getBaseUrl() plus slash v1 slash models inside try-catch. If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
    const response = await fetch(getBaseUrl() + '/v1/models'); // Fetch getBaseUrl() plus slash v1 slash models inside try-catch. If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
    if (response.ok) { // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
      const data = await response.json(); // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
      if (data) { // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
        const models = Object.values(data.data); // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
        return models.map((model) => model.id); // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
      } else { // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
        return []; // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
      }
    } else { // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
      return []; // If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
    }
  } catch (error) { // Fetch getBaseUrl() plus slash v1 slash models inside try-catch. If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
    return []; // Fetch getBaseUrl() plus slash v1 slash models inside try-catch. If response.ok, parse await response.json() into data and return data.data mapped to each model id string; otherwise return an empty array.
  }
}

async function sendMessage(options, onChunk, onDone) { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
  const url = getBaseUrl() + '/v1/chat/completions'; // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
  const headers = { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    'Content-Type': 'application/json',
  }; // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
  const body = { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    model: options.model || null,
    messages: options.messages || [],
    stream: false,
    temperature: 0.7,
    repeat_penalty: 1.15,
    frequency_penalty: 0.2,
    max_tokens: 1024,
  }; // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
  try { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    const response = await fetch(url, { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
      method: 'POST',
      headers: headers,
      body: JSON.stringify(body),
      signal: options.signal
    }); // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    if (!response.ok) { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
      throw new Error(`HTTP error: ${response.status}`); // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    } // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    const data = await response.json(); // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    const content = data.choices[0].message.content || ''; // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    if (onChunk) { // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
      onChunk(content); // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    } // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    if (options.onChunk) { // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
      options.onChunk(content); // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    } // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    if (options.onDone) { // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
      options.onDone(); // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
    } // Parse await response.json() into data and read content from data.choices[0].message.content (defaulting to empty string). Call onChunk or options.onChunk with content if provided, and call onDone or options.onDone if provided. In catch, log the error and call onDone or options.onDone if provided.
  } catch (error) { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    console.error(error); // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    if (options.onDone) { // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
      options.onDone(error); // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
    } // Define async function sendMessage(options, onChunk, onDone): send a POST fetch to getBaseUrl() plus slash v1 slash chat slash completions with Content-Type application/json header, signal from options. signal, and JSON.stringify body containing model from options.model, messages from options.messages, stream set to false, temperature 0.7, repeat_penalty 1.15, frequency_penalty 0.2, and max_tokens 1024.
  }
}

const ParallelAPI = { // On the final line at the top level (with no extra closing curly brace after it), assign window.ParallelAPI to an object containing checkHealth, fetchModels, sendMessage, getBaseUrl, and setBaseUrl.
  checkHealth: checkHealth,
  fetchModels: fetchModels,
  sendMessage: sendMessage,
  getBaseUrl: getBaseUrl,
  setBaseUrl: setBaseUrl
};

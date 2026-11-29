# Parallel ODS

A responsive, local-first chat workbench built for Open Data Science (ODS) and OpenAI-compatible inference backends. This project provides a privacy-focused environment where all processing happens locally on your machine, with zero cloud dependencies and fast local streaming capabilities.

## Key Features

- **Streaming Responses**: Real-time chat responses with live token rendering and progress indicators
- **Markdown Support**: Full Markdown formatting with syntax-highlighted code blocks for rich documentation
- **Configurable API Endpoint**: Connect to your local inference server via a configurable endpoint with local storage persistence
- **Automatic Model Detection**: Intelligent dropdown selection based on detected model types from your inference backend
- **Session Management**: Built-in session history and quick navigation through previous conversations
- **Keyboard Shortcuts**: Enter to send messages, Shift+Enter for new lines

## Architecture and File Structure

### Core Files

- `index.html`: Semantic layout with sidebar navigation, model selector dropdown, chat history display area, and input controls for message composition
- `style.css`: Modern dark-slate theme with responsive flex layout and custom code block formatting for enhanced readability
- `storage.js`: Session state management and local settings persistence to keep your configuration between sessions
- `api.js`: Universal client library for OpenAI and Ollama compatible endpoints with built-in health checking mechanisms
- `app.js`: Event handling, streaming UI updates, and Markdown rendering engine

### Additional Resources

For detailed documentation on usage, configuration options, and API integration patterns, refer to the companion project documentation in the same directory.

## Getting Started

### Running the Local Server

To serve this project locally for development or testing purposes:

1. Navigate to the `playground/parallel-ods` directory
2. Start the development server using Python's built-in HTTP server:
   ```bash
   python3 -m http.server 5500
   ```

Alternatively, you can use VS Code Live Server extension to serve the project in a browser-friendly manner.

### Connecting to Inference Servers

The application supports connection to both OpenAI and Ollama inference backends. To connect:

1. Open the `api.js` file in your code editor
2. Locate the endpoint configuration section
3. Enter your local inference server's URL (default local port: 11434)
   ```javascript
   // Example configuration for Ollama:
   serverUrl = 'http://localhost:11434';
   ```

The application will automatically detect available models from your inference backend and display them in the model selector dropdown.

### Default Configuration

- **Local Inference Port**: 11434 (Ollama default)
- **Server Port**: 5500 (development server)
- **Default Model Selection**: Auto-detect from detected models

## Privacy Considerations

Parallel ODS is designed with privacy as a core principle:

- All processing occurs locally on your machine
- No data is sent to external servers or cloud providers
- Your configuration, history, and interactions remain private
- No training or model inference happens remotely

This makes it ideal for personal use and environments where data privacy is paramount.

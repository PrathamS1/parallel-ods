// CommonJS entry point for Node.js environments (only if running in Node)

// State initialization constants (only used by initStorage)
const STATE_KEY = 'parall…tate';

// Initial state structure (used when localStorage is missing or empty)
const initialState = {
  models: [],
  lastModel: null,
  settings: {}
};

// Initialize storage from localStorage or create fresh state (async/await)
async function initStorage() {
  const stored = localStorage.getItem(STATE_KEY);

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return parsed; // Return existing state if it was valid JSON
    } catch (e) {
      console.warn('Failed to parse stored state:', e.message);
    }
  } else {
    return initialState; // Return fresh empty state on first load
  }
}

// Save current state to localStorage with a timestamped key (async/await)
async function saveState(state) {
  const timestamp = new Date().toISOString();
  const serialized = JSON.stringify({ ...state, timestamp });
  localStorage.setItem(STATE_KEY, serialized);
}

// Get models array from state or call initStorage and return it (async/await)
async function getModels() {
  const state = await initStorage();
  return state.models; // Return models array or the fresh initialized state's models
}

// Clear all storage by removing the key and resetting to initial empty state (async/await)
async function clearStorage() {
  localStorage.removeItem(STATE_KEY);
  // Reset to initial empty state to ensure consistency
  return initialState;
}

// Get the current lastModel value or null if not set (async/await)
async function getLastModel() {
  const state = await initStorage();
  return state.lastModel;
}

// Assign window.ParallelStorage = { methods } so browser environments can use it (static assignment)
window.ParallelStorage = { initStorage, saveState, getModels, clearStorage, getLastModel };

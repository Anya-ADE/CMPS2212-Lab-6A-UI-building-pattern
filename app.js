import { emitter } from "./event-emitter.js";
import { DataService } from "./data-service.js";

const state = {
  count: 0,
};

function renderList() {
  // target the log-list class
  const logList = document.querySelector("#log-list");
  if (!logList) return;

  // This code adds a new entry to the log card using <li> tag
  if (state.count >= 1) {
    const newEntry = document.createElement("li");
    newEntry.textContent = `Count changed to ${state.count}`;
    logList.appendChild(newEntry);
  }
}

function renderProgress() {
  // target the progress-fill element
  const progressFill = document.querySelector("#progress-fill");
  if (!progressFill) return;

  // Update the progress bar width
  progressFill.style.width = `${state.count}%`;
}

function renderDisplay() {
  const badge = document.querySelector(".badge");
  if (!badge) return;
  badge.textContent = `Count: ${state.count}`;
}

// Update render() so that all individual component render functions are called
function render() {
  renderList();
  renderProgress();
  renderDisplay();
}

emitter.on("count:changed", (count) => {
  state.count = count;
  render();
});

const button = document.querySelector("#btn-increment");
if (button) {
  button.addEventListener("click", () => {
    DataService.increment();
  });
}
render();


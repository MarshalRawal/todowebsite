// main.js
import { setupEventListeners } from './events.js';

document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners({
    textAreas: document.querySelectorAll('.expandingInput'),
    cancelBtn: document.getElementById('cancel'),
    openAddTask: document.getElementById('openaddtask'),
    addTaskDisplay: document.getElementById('addtaskdisplay'),
    openAddTaskDisplayBtn: document.getElementById('open-add-task-display'),
    addTaskBtn: document.getElementById('add-task'),
    addTaskAgain: document.getElementById('add-another-task'),
    addTaskAgainBtn: document.getElementById('add-another-task-btn'),
    savedTask: document.getElementById('saved-task'),
    inboxBtn: document.getElementById('inbox-btn'),
    inboxSizeNo: document.getElementById('inbox-size-no')
  });
});

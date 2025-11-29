// events.js
import { getTask, saveTask } from './storage.js';
import { savingAddTask, renderTask } from './dom.js';
const completedBtn = document.getElementById('completed-btn');
const todayBtn = document.getElementById('today');
const getView = ()=>{
  return localStorage.getItem('view');
};
const directAddTask = document.getElementById('directAddTask');
const centerAddTask = document.getElementById('centeringAddTask');
export function setupEventListeners({
  textAreas,
  addTaskBtn,
  savedTask,
  addTaskDisplay,
  openAddTask,
  addTaskAgain,
  addTaskAgainBtn,
  cancelBtn,
  openAddTaskDisplayBtn,
  inboxBtn,
  inboxSizeNo
}) {
  let active = 0;
  let editing = null;
  let localStorageData = getTask();
  const taskStorageData = getTask();

  textAreas.forEach(textArea => {
    textArea.addEventListener('input', () => {
      textArea.style.height = 'auto';
      textArea.style.height = textArea.scrollHeight + 'px';
      if (textArea.value.trim() !== '') {
        addTaskBtn.style.cursor = 'pointer';
        addTaskBtn.style.backgroundColor = 'red';
      } else {
        addTaskBtn.style.cursor = '';
        addTaskBtn.style.backgroundColor = '';
      }
    });
  });

  //This is the Cancel Button
  cancelBtn.addEventListener('click', () => {
    openAddTask.classList.remove('hidden');
    centerAddTask.classList.remove('hidden');
    if(JSON.parse(localStorage.getItem('tasks')).length !== 0){
      openAddTask.classList.add('hidden');
      completedtMessage.classList.add('hidden');
      centerAddTask.classList.add('hidden');
      addTaskAgainBtn.classList.remove('hidden');
      addTaskAgainBtn.classList.add('flex'); }
    // if(getView()==='completed'){
    //   addTaskAgainBtn.classList.remove('hidden');
    //   addTaskAgainBtn.classList.add('flex');
    // }

    if (!active) {
      addTaskDisplay.classList.add('hidden');
      // openAddTask.classList.remove('hidden');
      addTaskAgainBtn.classList.remove('hidden');
      addTaskAgainBtn.classList.add('flex');
      savedTask.classList.remove('hidden');
      savedTask.classList.add('block');
    } else {
      savedTask.classList.remove('hidden');
      savedTask.classList.add('block');
      addTaskDisplay.classList.add('hidden');
      addTaskAgain.classList.remove('hidden');
      addTaskAgain.classList.add('flex');
    }
    if(getView() == 'completed'){
      addTaskAgainBtn.classList.add('hidden');
      savedTask.classList.add('hidden');
      completedtMessage.classList.remove('hidden');
    }
  });


  //the main AddTask Button
  openAddTaskDisplayBtn.addEventListener('click', () => {
    centerAddTask.classList.replace('hidden','block');
    centerAddTask.classList.remove('flex','bg-black/50','fixed','inset-0','z-50');
    addTaskDisplay.classList.remove('hidden');
    addTaskDisplay.classList.add('block');
    addTaskDisplay.classList.replace('w-4/5','w-[42%]');
    addTaskDisplay.classList.add('py-1');
    openAddTask.classList.add('hidden');
  });


  //Inner addtaskbtn that actually adds the task
  addTaskBtn.addEventListener('click', () => {
    addTaskAgain.classList.remove('hidden');
    addTaskAgainBtn.classList.remove('hidden');
    addTaskAgainBtn.classList.add('flex');
    const title = textAreas[0].value.trim();
    const description = textAreas[1].value.trim();
    if (!title && !description) {return;} // don't close form if empty
    // Now show/hide consistently
    centerAddTask.classList.add('hidden');
    savedTask.classList.remove('hidden');
    savedTask.classList.add('block');
    openAddTask.classList.add('hidden');
    inboxSizeNo.textContent = `${getTask().length}`;
    if (editing != null) {
      const tasks = getTask();
      tasks.forEach(task => {
        if (editing == task.id) {
          task.title = title;
          task.description = description;
        }
      });
      saveTask(tasks);
      const editElement = document.getElementById(`${editing}`);
      editElement.querySelector('.title').textContent = title;
      editElement.querySelector('.description').textContent = description;
      editing = null;
      saveTask.classList.remove('hidden');
    } else {
      const status = getView() === 'inbox' ? 'not-today' : 'today';
      const task = { id: Date.now(), title, description, today: status };
      localStorageData.push(task);
      saveTask(localStorageData);
      savingAddTask(task);
    }
    if(getView() == 'completed'){
      // savedTask.classList.add('hidden');
      // addTaskAgainBtn.classList.add('hidden');
      // localStorage.setItem('view','inbox');
      completedtMessage.classList.add('hidden');
      renderTask('inbox',taskStorageData);
      orangeBg(inboxBtn);
    }
  });
  addTaskAgainBtn.addEventListener('click', () => {
    active = 1;
    centerAddTask.classList.replace('hidden','block');
    centerAddTask.classList.remove('flex','bg-black/50','fixed','inset-0','z-50');
    addTaskDisplay.classList.replace('w-[50%]','w-4/5');
    addTaskDisplay.classList.remove('hidden');
    addTaskDisplay.classList.add('block');
    addTaskAgainBtn.classList.add('hidden');
  });

  savedTask.addEventListener('click', e => {
    const editBtn = e.target.closest('.edit-btn');
    if (editBtn) {
      centerAddTask.classList.remove('hidden');
      centerAddTask.classList.add('flex');
      const taskElement = editBtn.closest('.task-template');
      editing = Number(taskElement.id);
      if (taskElement) {
        addTaskAgainBtn.classList.add('hidden');
        addTaskDisplay.classList.remove('hidden');
        addTaskDisplay.classList.add('block');
        textAreas[0].value = taskElement.querySelector('.title').textContent;
        textAreas[1].value = taskElement.querySelector('.description').textContent;
        savedTask.classList.add('hidden');
      }
    }
  });

  savedTask.addEventListener('click', e => {
    const deleteBtn = e.target.closest('.delete');
    if (deleteBtn && confirm('Do you want to delete this task?')) {
      const taskElement = deleteBtn.closest('.task-template');
      localStorageData = localStorageData.filter(task => task.id !== Number(taskElement.id));
      saveTask(localStorageData);
      taskElement.remove();
      inboxSizeNo.textContent = `${getTask().length}`;
    }
  });

  // Initial render
  if (getTask().length > 0) {
    renderTask('Inbox',taskStorageData);
    openAddTask.classList.add('hidden');
    addTaskAgain.classList.remove('hidden');
    addTaskAgain.classList.add('flex');
    orangeBg(inboxBtn);
    inboxSizeNo.textContent = `${getTask().length}`;
  }
  const completedtMessage = document.querySelector('.completed-title');
  function renderCompletedTask(taskArr) {
    const timeObj = {};
    taskArr.forEach((task)=>{
      if(!timeObj[task.date]){
        timeObj[task.date] = [];
      }
      timeObj[task.date].push(task);
    });
    completedtMessage.innerHTML = '<p class="text-3xl font-bold w-full  mt-5 mb-2">Activity: All projects</p>';
    for (const key in timeObj){
      const keytime = document.createElement('h3');
      keytime.textContent = key;
      keytime.className = 'text-md font-semibold mt-8 mb-2 border-black  w-full block';
      completedtMessage.appendChild(keytime);
      timeObj[key].forEach((task)=>{
        const timep = document.createElement('p');
        const completedChildElement = document.createElement('p');
        completedChildElement.innerHTML = `<span class="font-bold">You</span> completed a task: ${task.title}`;
        timep.textContent = `${task.time}`;
        timep.className = 'text-[11px] text-gray-500 mt-2 pb-2';
        completedChildElement.className = 'pt-2 border-t-[1px] w-full text-sm';
        completedtMessage.appendChild(completedChildElement);
        completedtMessage.appendChild(timep);
      });
    }
  }
  const renderIsInbox = ()=>{
    renderTask('Inbox',taskStorageData);
  };
  function renderIsCompleted() {
    const completedCon = JSON.parse(localStorage.getItem('completedtasks')) || [];
    renderCompletedTask(completedCon);
  }
  // to check what webpage must be active
  function checkCondition() {
    const condition = localStorage.getItem('view') || 'inbox';
    const localcheckData = JSON.parse(localStorage.getItem('tasks'))||[];
    if(condition === 'inbox'){
      completedtMessage.classList.add('hidden');
      savedTask.classList.remove('hidden');
      savedTask.classList.add('block');
      addTaskAgainBtn.classList.remove('hidden');
      addTaskAgainBtn.classList.add('flex');
      orangeBg(inboxBtn);
      if(localcheckData.length !== 0){
        openAddTask.classList.add('hidden');
      }
      else{
        openAddTask.classList.remove('hidden');
        openAddTask.classList.add('flex');
      }
      renderIsInbox();
    }
    else if(condition === 'completed' ){
      openAddTask.classList.add('hidden');
      completedtMessage.classList.remove('hidden');
      completedtMessage.classList.add('block');
      savedTask.classList.add('hidden');
      addTaskAgainBtn.classList.add('hidden');
      renderIsCompleted();
      orangeBg(completedBtn);
    }
  }
  checkCondition();
  savedTask.addEventListener('click',(e)=>{
    const taskCompletedObj = {
      id:'',
      title:'',
      description:'',
      date:'',
      time:''
    };
    const taskCompletedBtn = e.target.closest('.task-completed');
    if(taskCompletedBtn) {
      const taskElement = taskCompletedBtn.closest('.task-template');
      const title = taskElement.querySelector('.title');
      const description = taskElement.querySelector('.description');
      taskCompletedObj.id = taskElement.id;
      taskCompletedObj.title = title.textContent;
      taskCompletedObj.description = description.textContent;
      const date = new Date();
      const day = date.getDate();
      const month = date.toLocaleString('en-GB',{month:'short'});
      const weekday = date.toLocaleString('en-GB', { weekday: 'long' });
      const formatDate = `${day} ${month} . ${weekday}`;
      const formatTime = date.toLocaleString('en-GB',{
        hour: '2-digit',
        minute: '2-digit',
        hour12: false // 24-hour format
      });
      taskCompletedObj.time = formatTime;
      taskCompletedObj.date = formatDate;
      let taskCompletedStorage = JSON.parse(localStorage.getItem('completedtasks'))||[];
      taskCompletedStorage.push(taskCompletedObj);
      localStorage.setItem('completedtasks',JSON.stringify(taskCompletedStorage));
      taskElement.remove();
      localStorageData = localStorageData.filter(t => t.id !== Number(taskCompletedObj.id));
      localStorage.setItem('tasks', JSON.stringify(localStorageData));
    }
  });
  completedBtn.addEventListener('click',() => {
    localStorage.setItem('view','completed');
    checkCondition();
    orangeBg(completedBtn);
  });
  function orangeBg(activeParameter){
    inboxBtn.classList.remove('bg-orange-100', 'text-orange-600');
    inboxBtn.classList.add('hover:bg-gray-200');
    completedBtn.classList.remove('bg-orange-100', 'text-orange-600');
    completedBtn.classList.add('hover:bg-gray-200');
    todayBtn.classList.remove('bg-orange-100', 'text-orange-600');
    todayBtn.classList.add('hover:bg-gray-200');
    activeParameter.classList.add('bg-orange-100','text-orange-600');
    activeParameter.classList.remove('hover:bg-gray-200');

  };
  inboxBtn.addEventListener('click',()=>{
    localStorage.setItem('view','inbox');
    const inoboxLocalStorage = JSON.parse(localStorage.getItem('tasks'));
    saveTask(inoboxLocalStorage);
    checkCondition();
    orangeBg(inboxBtn);
    renderTask('Inbox',taskStorageData);
  });
  todayBtn.addEventListener('click',()=>{
    savedTask.classList.remove('hidden');
    savedTask.classList.add('block');
    addTaskAgainBtn.classList.remove('hidden');
    addTaskAgainBtn.classList.add('flex');
    completedtMessage.classList.add('hidden');
    const checkTodayData = [...JSON.parse(localStorage.getItem('tasks'))];
    const TodayDate = checkTodayData.filter((elem)=>elem.today === 'today');
    console.log(TodayDate);
    renderTask('Today',TodayDate);
    localStorage.setItem('view','today');
    orangeBg(todayBtn);
  });


  //this is the side bar addTask button
  directAddTask.addEventListener('click', () => {
    addTaskDisplay.classList.remove('hidden');
    centerAddTask.classList.remove('hidden','block');
    centerAddTask.classList.add('flex','bg-black/50','fixed','inset-0','z-50');
    addTaskDisplay.classList.add('block');
    addTaskDisplay.classList.replace('w-4/5','w-[42%]');
    // textAreas.classList.replace('text-md','text-2xl');
    addTaskDisplay.classList.add('py-1');
    // addTaskDisplay.classList.add('z-51');
    if(getView() === 'inbox' || getView() === 'today'){
      completedtMessage.classList.add('hidden');
      centerAddTask.classList.remove('hidden');
      centerAddTask.classList.add('flex');
    }
    else{
    }
});
  centerAddTask.addEventListener('click',(e)=>{
    if(e.target === centerAddTask){
      centerAddTask.classList.add('hidden');
      // addTaskDisplay.classList.add('hidden'); // hide popup
      if(getView() == 'completed'){
       
      }
      else{
        addTaskAgainBtn.classList.remove('hidden');
        addTaskAgainBtn.classList.add('flex');}
    }
});
}
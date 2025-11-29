import { getTask } from './storage.js';
const savedTask = document.getElementById('saved-task');
const inboxtext = document.getElementById('myParagraph');

const p = document.createElement('p');
export function savingAddTask(item) {
  const div = document.createElement('div');

  div.innerHTML = `<div class="task-template mx-auto" id='${item.id}'>
        <div class="border-b-[1px]   pb-3 flex  w-4/5   justify-between group">
          <div class="flex items-center">
            <div class="flex">
              <svg  class=" text-gray-400 invisible group-hover:visible group-hover:flex hover:text-gray-500 hover:bg-gray-100 rounded-sm mr-1 hover:cursor-pointer"
                xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24">
                <path fill="currentColor"
                  d="M12 16c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2M6 16c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m12 12c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2m0-6c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2s.9-2 2-2" />
              </svg>
              <svg class="task-completed text-gray-300 hover:text-gray-500 hover:cursor-pointer" xmlns="http://www.w3.org/2000/svg"
                width="22" height="22" viewBox="0 0 24 24">
                <path fill="currentColor"
                  d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10s10-4.5 10-10S17.5 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4l8-8z" />
              </svg>
            </div>
            <div class="pt-4 pl-3">
              <p class="text-md title">${item.title}</p>
              <p class="text-sm description">${item.description}</p>
            </div>
          </div>
      
          <div class="pt-4 gap-1 hidden group-hover:flex">
            <svg  xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
              class="edit-btn text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-sm mr-1 hover:cursor-pointer">
              <path fill="currentColor"
                d="m19.07 14.88l2.05 2.05L15.06 23H13v-2.06zm1.97-1.75c.14 0 .27.06.38.17l1.28 1.28c.22.21.22.56 0 .77l-1 1l-2.05-2.05l1-1c.11-.11.25-.17.39-.17M17 4v6l-2-2l-2 2V4H9v16h2v2H7c-1.05 0-2-.95-2-2v-1H3v-2h2v-4H3v-2h2V7H3V5h2V4a2 2 0 0 1 2-2h12c1.05 0 2 .95 2 2v6l-2 2V4zM5 5v2h2V5zm0 6v2h2v-2zm0 6v2h2v-2z" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
            class="delete text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-sm mr-1 hover:cursor-pointer">
        <path fill="currentColor"
          d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM8 9h8v10H8zm7.5-5l-1-1h-5l-1 1H5v2h14V4z" />
          </svg>
            <svg  xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
              class="text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-sm mr-1 hover:cursor-pointer">
              <path fill="currentColor"
                d="M9 22a1 1 0 0 1-1-1v-3H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6.1l-3.7 3.71c-.2.19-.45.29-.7.29zm1-6v3.08L13.08 16H20V4H4v12z" />
            </svg>
            
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
            class="text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-sm mr-1 hover:cursor-pointer">
              <path fill="currentColor"
                d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2" />
            </svg>
            
          </div>
        </div>
        </div>`;
  savedTask.append(div);
}
export function renderTask(text='Inbox',data) {
  p.className = ('text-3xl font-bold');
  p.textContent = text;
  p.id = 'myParagraph';
  savedTask.innerHTML = '';
  savedTask.prepend(p);
  data.forEach((d)=>{
    savingAddTask(d);
  }
  )};

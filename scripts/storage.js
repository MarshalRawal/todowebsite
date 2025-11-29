export function getTask(){
  return (JSON.parse(localStorage.getItem('tasks'))||[]);
}
export function saveTask(tasks){
  return localStorage.setItem('tasks',JSON.stringify(tasks));
}
const todo= document.querySelector('#todo');
const progress= document.querySelector('#progress');
const done= document.querySelector('#done');
const tasks= document.querySelector('.task');

tasks.forEach(task => {
    task.addEventListener("drag", (e) =>{
      console.log("dragging", e)
    })
})
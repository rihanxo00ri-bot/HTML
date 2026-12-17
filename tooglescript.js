
let Defaulttheme = "light-theme";

function themeupdater(update){
   let currenttheme;
  
   document.body.classList.forEach(function(className){
        
    if(className.endsWith("-theme")){
            currenttheme = className;
        }     
   });
    document.body.classList.replace(currenttheme , update);
  
}

function saver(save){
    localStorage.setItem("currentstate",save);
    
}

function storer(){
 
     return localStorage.getItem("currentstate");
}





let themechg = document.querySelector("#theme-chg");
themechg.addEventListener("change", function (dets){
   
   let themedrop  = dets.target.value ; 
   
   themeupdater(themedrop);
   saver(themedrop);
   
})


function checker(){
    let apply = storer();
  if(apply){
    themeupdater(apply);
    themechg.value =apply;
 }
 else{
    themeupdater(Defaulttheme);
     themechg.value = apply;
 } 
}
checker();


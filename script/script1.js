function excutein(name){
    console.log("welcome " + name);
}

function excute(callback){
    callback("rihan")
}

excute(excutein);


setTimeout(() => {
    console.log(" welcome after 3 sec");
}, 3000);



let nums = [ 10, 20, 30];
nums.forEach(
    (num) => {
        console.log(num)
    }
);
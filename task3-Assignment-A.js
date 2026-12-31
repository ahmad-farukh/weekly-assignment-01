import data from "./task1-Data.js";

//by id find the tasks so we use a build in  function to complete this task 

let a=Number(prompt("plz enter a number in it to find the current id in data"));


let b=data.find((item)=>{

    if(item.id==a){
        return (item.id)
    }
})
if (b === undefined) {
    b = null;
}

console.log(b);




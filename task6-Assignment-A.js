import data from "./task1-Data.js";



//in this we can sort the tasks hours in ascending order without changing the orignal array 

let a=[...data].sort((a,b)=>{

    return b.hours-a.hours;
})

console.log(data)

//the difference between the original array and the new array 

console.log(a)


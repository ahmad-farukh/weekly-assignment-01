import data from "./task1-Data.js";



//in this we can group the tasks by projectId.
const group_task=data.reduce((accumlator,current_value)=>{

    if(!accumlator[current_value.projectId]){

        accumlator[current_value.projectId]=[];
    }

    accumlator[current_value.projectId].push(current_value)

    return accumlator;




},{})

console.log(group_task)
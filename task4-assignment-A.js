import data from "./task1-Data.js";

console.log(data)

//count the status in each task 

let a=data.reduce((accumaltor,currentvalue)=>{

    if(currentvalue.status=="pending"){

        accumaltor.pending++;
    }
    else if(currentvalue.status=="done"){
        
         accumaltor.done++;
    }
    else if(currentvalue.status=="in-progress"){

         accumaltor.inprogress++;
    }

return accumaltor;



},{
    pending:0,
    done:0,
    inprogress:0,
})


console.log(a)
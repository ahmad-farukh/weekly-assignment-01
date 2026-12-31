import data from "./task1-Data.js"


//find the toal hours of the tasks ;

let a=data.reduce((accumaltor,currentvalue)=>{

    return(
        accumaltor+currentvalue.hours
    )
},0)


console.log(a)


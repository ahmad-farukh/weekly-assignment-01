import data from "./task1-Data.js";

// find the title of pending tasks hum na jo ha wo filter ko use kiya ha or is ka ilawa new 
//array return krna ka liya map ko takay hum title mil sakay.


let title = data
  .filter((i) => {
    return i.status == "pending";
  })
  .map((i) => {
    return i.title;
  });

console.log(title);


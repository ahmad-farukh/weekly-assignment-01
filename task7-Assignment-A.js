import data from "./task1-Data.js";


//Update one task's status and return a new array, using the spread operator.

let a = Number(prompt("Enter task ID"));
let b = prompt("Enter new status");

function updated(a, b) {

    let c = [...data];

    c.forEach((item, index) => {

        if (item.id === a) {

            c[index] = {
                ...item,
                status: b
            };

        }

    });

    return c;
}

let result = updated(a, b);

console.log(result);
console.log(data);




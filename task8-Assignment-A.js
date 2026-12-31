import data from "./task1-Data.js";


// Load the tasks after a one-second delay using a Promise and async/await, handling errors with 
//try/catch
async function loadTasks() {
    try {
        for (let i = 0; i < data.length; i++) {

            await new Promise((resolve) => {
                setTimeout(resolve, 1000);
            });

            console.log(data[i]);
        }

        console.log("All tasks loaded!");

    } catch (error) {
        console.log("Error:", error);
    }
}

loadTasks();
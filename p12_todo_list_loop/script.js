const userTasks = [];

let userInput;

do {
    userInput = prompt("Enter task: ");

    if (userInput.toLowerCase() === "done") {
        break;
    }

    userTasks.push(userInput);   
} while (true);


console.log("Your tasks:");
userTasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`)
});

for (let task, index of userTasks) {

}
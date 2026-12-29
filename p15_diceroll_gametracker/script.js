const scoreTracker = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
}

function getDice() {
    const roll = Math.floor(Math.random() * 6) + 1;
    scoreTracker[roll]++;
    console.log(`You rolled a ${roll}!`);
}

function displayScores() {
    console.log("Dice Roll Score Tracker");
    console.log("=======================");
    for (const score in scoreTracker) {
        console.log(`${score}: ${scoreTracker[score]} times`);
    }
}

for (let i = 0; i < 100; i++) {
    getDice();
}

displayScores();
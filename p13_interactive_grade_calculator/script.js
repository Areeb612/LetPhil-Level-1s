function calculateAvg(score1, score2, score3) {
    return (score1 + score2 + score3) / 3;
}

function assignGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F"
    }
}

// const score1 = parseFloat(prompt("Enter first score: "));
// const score2 = parseFloat(prompt("Enter second score: "));
// const score3 = parseFloat(prompt("Enter third score: "));

const scores = [];

for (let i = 0; i < 3; i++) {
    let score = parseFloat(prompt(`Enter Score ${i + 1}: `));
    scores.push(score)
}

const average = calculateAvg(...scores).toFixed(2);
const final = assignGrade(average);

console.log(`Average Score: ${average}`);
console.log(`Final Grade: ${final}`);
const students = [];

function addStudent(name, grade) {
    students.push({
        name,
        grade
    })
}

function removeStudent(name) {
    const index = students.findIndex(student => student.name === name);
    if (index !== -1) {
        students.splice(index, 1);
        console.log(`${name} has been removed.`)
    } else {
        console.log(`${name} was not found.`)
    }
}

function filterStudentsByGrade(minGrade) {
    return students.filter(student => student.grade > minGrade);
}

function formatStudents() {
    return students.map(student => 
        `${student.name} - Grade: ${student.grade}`);
}

console.log("Students = ", students);

addStudent("Areeb", 100);
addStudent("Alice", 85);
addStudent("Bob", 90);
addStudent("Charles", 78);
addStudent("Davie", 60);
addStudent("Emma", 92);

console.log("STUDENT LIST");
console.log("=============")
console.log(formatStudents());

removeStudent("Charles");

console.log("STUDENT LIST");
console.log("=============")
console.log(formatStudents());

console.log("Students with grades higher than 80");
console.log(filterStudentsByGrade(80));

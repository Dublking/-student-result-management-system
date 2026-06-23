// student_management_system.js

// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 21,
        department: "Mathematics",
        scores: [40, 45, 50]
    },
    {
        id: 3,
        name: "David",
        age: 22,
        department: "Physics",
        scores: [88, 92, 95]
    },
    {
        id: 4,
        name: "Sarah",
        age: 19,
        department: "Biology",
        scores: [60, 75, 80]
    },
    {
        id: 5,
        name: "Michael",
        age: 23,
        department: "Engineering",
        scores: [55, 65, 70]
    }
];

console.log("=== ALL STUDENTS ===");

// 1. Display All Students
students.forEach(student => {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
    );
});

console.log("\n=== AVERAGE SCORES ===");

let bestStudent = null;
let highestAverage = 0;

// 2. Calculate Average Score
students.forEach(student => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    console.log(
        `${student.name} - Average Score: ${average.toFixed(2)}`
    );

    // Track best student
    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = student;
    }
});

console.log("\n=== PASS OR FAIL ===");

// 3. Determine Pass or Fail
students.forEach(student => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    const result = average >= 50 ? "PASS" : "FAIL";
    console.log(`${student.name} - ${result}`);
});

console.log("\n=== BEST STUDENT ===");

// 4. Find the Best Student
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`); 
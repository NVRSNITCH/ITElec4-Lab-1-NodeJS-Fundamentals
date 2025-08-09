const { hasPassingGrade } = require('./utils.js');
const studentName = "Joshua Jay F. Boncajes";
const grades = [88, 92, 78, 95, 85];
const studentDetails = {
    major : "Information Technology",
    year : 4,
};

const calculateAverage = (grades) => {
    return grades.reduce((a, b) => a + b, 0) / grades.length;
    };

const averageGrade = calculateAverage(grades);

console.log(`Student: ${studentName}`);
console.log(`Major: ${studentDetails.major}`);
console.log(`Year: ${studentDetails.year}`);
console.log(`Grades: ${grades.join(', ')}`);
console.log(`Average Grade: ${averageGrade}`);

if (hasPassingGrade(averageGrade)) {
    console.log(`Congratulations! You have a passing average.`);
} else {
    console.log(`You need to improve your average grade.`);
}
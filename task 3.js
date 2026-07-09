let student = {
    name: "Prasanna",
    department: "Computer Science",
    marks: [85, 90, 78, 88, 92]
};

let { name, department, marks } = student;

let [mark1, mark2, mark3] = marks;

let totalMarks = mark1 + mark2 + mark3;
let averageMarks = totalMarks / 3;

console.log("Student Name :", name);
console.log("Department   :", department);
console.log("Total Marks  :", totalMarks);
console.log("Average Marks:", averageMarks);
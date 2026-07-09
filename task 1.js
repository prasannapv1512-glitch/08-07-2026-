// Task 1: Employee Salary Dashboard

let employees = [
  { id: 101, name: "prasanna", salary: 45000 },
  { id: 102, name: "John", salary: 60000 },
  { id: 103, name: "Arun", salary: 120000 },
  { id: 104, name: "Abi", salary: 55000 },
  { id: 105, name: "Divya", salary: 40000 }
];

let employeeNames = employees.map(emp => emp.name);
console.log("Employee Names:");
console.log(employeeNames);

let highSalaryEmployees = employees.filter(emp => emp.salary > 50000);
console.log("Employees with Salary > 50,000:");
console.log(highSalaryEmployees);

let firstHighSalaryEmployee = employees.find(emp => emp.salary > 100000);
console.log("First Employee with Salary > 1,00,000:");
console.log(firstHighSalaryEmployee);

let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
console.log("Total Salary Expense:" + totalSalary);
//Task 1: use for looop to convert the marks array to result array
let marks = [100,200,300,350,220];
let result = [];
for (mark of marks) {
    if(mark < 300){
        result.push(mark)
    }
}
console.log("Result array: "+result)

//filter is also higher order function and returns boolean value
const filteredArray = marks.filter((value) => {return value <= 220});
console.log("Filtered array: "+filteredArray)

//task 2: use for loop to caluclate the total marks obtained
let total = 0;  
for (mark of marks) {
    total += mark;
}
console.log("Total marks obtained: "+total)

//reduce() is also higher order function and returns a single value
//It takes two parameters, first is a callback function and second is initial value
const reducedTotal = marks.reduce((acc, value)=>{return acc + value},0)
console.log("Reduced total marks obtained: "+reducedTotal)

//Object
// const student = {
//     ID: 44,
//     name:'Rehan',
//     "Roll Number": 23, //cannot access using dot method
//     Address:"Dhulikhel",
//     Age: 22,
//     Semester: "6th",
// }
// console.log(student)
// console.log(student.name)
// console.log(student['Roll Number'])
// student.Address="Kathmandu"
// console.log(student)


//array of objects
const student1={
    name:"Hari",age:24
}
const student2={
    name:"Sita",
    age:30
}

const students = [student1,student2]
for(let std of students){
    console.log(std.name)
}
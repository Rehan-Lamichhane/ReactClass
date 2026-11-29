// max_1(5,6,2)
// // func_max(3,66,44): AAgadi call garna mildayna
// // func_max(4,2,1)

// function max_1(a,b,c){
//     console.log("Using declaration:")
//     if(a>b && a>c){
//         console.log( a+ " is greatest");
//     }
//     else if (b>c && b>a) {
//         console.log(b+" is greatest");
        
//     } else {
//         console.log(c+" is greatest");
        
//     }
// }

// const func_max = function max_2(a,b,c){
//     console.log("Using Function Expression")
//     if(a>b && a>c){
//         console.log( a+ " is greatest");
//     }
//     else if (b>c && b>a) {
//         console.log(b+" is greatest");
        
//     } else {
//         console.log(c+" is greatest");
        
//     }
// }
// const func_max3  =(a,b,c)=>{
//     console.log("Using arrow function")
//     if(a>b && a>c){
//         console.log( a+ " is greatest");
//     }
//     else if (b>c && b>a) {
//         console.log(b+" is greatest");
        
//     } else {
//         console.log(c+" is greatest");
        
//     }
// }

// // max_1(5,6,2)
// func_max(3,66,44)
// func_max(4,2,1)
// let even=0;
// console.log("Even numbers are : ")

// const func_even = function(a){
//     // for(let i =2;i<100;i=i+2){
//     //     console.log(i)
//     // }
//     even += 2;
//     console.log(even)
//     if(even >= 100){
//         return even;
//     }
//     else{
//         func_even();
//     }
    
   
// }
// // func_even(10)
// func_even()

// const func_range = ()=>{
//     // let i=1;
//     for (let i = 1;i< 100;i++){
//         if(i%3 == 0){
//             console.log(i +" is divisible by 3.")
//         }
//     }
// }

// func_range();

// const student = ["Ram","Hari","123","College"];
// //accessing array elements
// console.log(student[2])
// //2D array
// const matrix = [[1,2,3],[4,5,6],[7,8,9]]
// console.log(matrix)
// //array overwrite
// student[2] = "Sita"
// console.log(student)

// //loops in array
// for(let i =0 ; i<student.length;i++){
//     console.log(student[i])
// }

// //for...of#
// for(let name of student){
//     console.log(name)
// }

//Task:

let fruits = ["Mango","Litchi","Apple","Banana"]
fruits[1] = "Volovo"
for (let element  of fruits){
    console.log(element)
}
// function get_name(name){
//     return name
// }

const executeFunction = (fn, name)=>{
    return fn(name)
}

console.log(executeFunction((name)=>{return name}, "Rehan"))

//here get_name() is called call back function and executeFunction is known as higher order function

//create a higher order function to calculate operation like sum, sub, mul

function sum(a,b){
    return a+b
}
function sub(a,b){
    return a-b
}
function mul(a,b){
    return a*b
}

const calucate = (fn,a,b)=>{
    return fn(a,b)
}

console.log(calucate(sum,4,6))
console.log(calucate(sub,4,6))
console.log(calucate(mul,4,6))
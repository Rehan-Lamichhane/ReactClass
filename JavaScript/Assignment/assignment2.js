//QUESTION NO 1
//Higher order fuction
function calculate(fn, number){
    return fn(number)
}

function double(num){
    return num*2
}

console.log("Double: "+calculate(double, 5)) //10

//QUESTION NO 2
function triple(num){
    return num*3
}
console.log("Triple: "+calculate(triple, 5)) //15


//QUESTION NO 3
function square(num){
    return num*num
}
console.log("Square: "+calculate(square, 5)) //25

//higher order function greet(fn,name)
//QUESTION NO 4

function greet(fn, name){
    return fn(name)
}

function sayHello(name){
    return "Hello "+name
}
console.log(greet(sayHello, "Rehan")) 

//QUESTION NO 5
function welcome(name){
    return "Welcome "+name
}
console.log(greet(welcome, "Rehan")) 

//QUESTION NO 6
function goodMorning(name){
    return "Good morning "+name
}
console.log(greet(goodMorning, "Rehan"))

//map
//double every number
number = [1,5,8,3,6]
console.log("Original Number: "+number)
doubled_number = number.map((value)=>{return value*2})
console.log("Doubled Number: "+doubled_number) 

//triple every number
tripled_number = number.map((value)=>{return value*3})
console.log("Tripled Number: "+tripled_number)

//square every number
squared_number = number.map((value)=>{return value*value})
console.log("Squared Number: "+squared_number)

//convert every name to uppercase
names = ["Ram","Hari","Sita"]   
console.log("Original Names: "+names)
uppercase_names = names.map((name)=>{return name.toUpperCase()})
console.log("Uppercase Names: "+uppercase_names)

//Add Mr. before every name
mr_names = names.map((name)=>{return "Mr. "+name})
console.log(mr_names)

//Add Rs. before every price
rs_prices = number.map((price)=>{return "Rs."+price})
console.log("Prices in Rs.: "+rs_prices)

//Bonus question
//Q1 in function expression
const double_exp = function(num){
    return num*2
}
//Q1 in arrow function
const double_arrow = (num) => { return num*2 };
console.log("Using function expression: "+double_exp(5))
console.log("Using arrow function: "+double_arrow(5))

//Q2 in function expression
const triple_exp = function(num){
    return num*3
}
//Q2 in arrow function
const triple_arrow = (num) => { return num*3 };
console.log("Using function expression: "+triple_exp(5))
console.log("Using arrow function: "+triple_arrow(5))

//Q3 in function expression
const square_exp = function(num){
    return num*num
}
//Q3 in arrow function
const square_arrow = (num) => { return num*num };
console.log("Using function expression: "+square_exp(5))
console.log("Using arrow function: "+square_arrow(5))
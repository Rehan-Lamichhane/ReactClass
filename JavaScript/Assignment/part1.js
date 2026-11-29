//print numbers from 1 to 100.
console.log("Numbers from 1 to 100 are : ")
for (let i=1;i<=100;i++){
    console.log(i)
}

//print even numbers from 1 to 100.
console.log("Even numbers from 1 to 100 are : ")
for (let i=2;i<=100;i=i+2){
    console.log(i)
}

//find the sum of numbers from 1 to n
console.log("Sum of numbers from 1 to 100 is : ")
let sum = 0;
for (let i=1;i<=100;i++){
    sum += i;
}
console.log(sum);

//find the factorial of a number
console.log("Factorial of a number is : ")
let num=5;
function factorial(n){
    if(n==0 || n==1){
        return 1;
    }
    else{
        return n*factorial(n-1);
    }
}
console.log("Factorial of " + num + " is: " +  factorial(num));

//reverse a number
console.log("Reverse of a number is : ")
let orginalNum = 12345;
let reversedNum = 0;
for(let i=orginalNum;i>0;i=Math.floor(i/10)){
    let lastDigit = i%10;
    reversedNum = reversedNum*10 + lastDigit;
}
console.log("Original Number: " + orginalNum);
console.log("Reversed Number: " + reversedNum);

//find the palindrome of a number
console.log("Palindrome check of a number : ")
if(orginalNum == reversedNum){
    console.log(orginalNum + " is a palindrome number");
}else{
    console.log(orginalNum + " is not a palindrome number");
}

//find the largest of three numbers
console.log("Largest of three numbers : ")
let a = 10;
let b = 20;
let c = 30;

if(a>b && a>c){
    console.log(a + " is the largest number");
}else if(b>c && b>a){
    console.log(b + " is the largest number");
}else{
    console.log(c + " is the largest number");
}


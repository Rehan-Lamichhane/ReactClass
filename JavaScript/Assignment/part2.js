//area of rectangle
function areaOfRectangle(length, width) {
    return length * width;
}
console.log("Area of rectangle: " + areaOfRectangle(5, 10));
areaOfRectangle(5, 10);

//return the maxium of two numbers
function maxOfTwoNumbers(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }   
}
console.log("Maximum of two numbers: " + maxOfTwoNumbers(10, 20));
// maxOfTwoNumbers(10, 20);

//count the vowels in a string
function countVowels(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === 'a' || str[i] === 'e' || str[i] === 'i' || str[i] === 'o' || str[i] === 'u') {
            count++;
        }
    }
    return count;
}
console.log("Number of vowels in 'hello': " + countVowels("hello"));
// countVowels("hello");

//reverse a string
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log("Reversed string of 'hello': " + reverseString("hello"));


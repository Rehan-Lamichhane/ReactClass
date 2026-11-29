//printing my favorite movies
let fav_movies = ["Inception", "The Dark Knight", "Interstellar", "The Matrix", "Fight Club"];
console.log("My favorite movies are:");
for(let movie of fav_movies){
    console.log(movie);
}

//find the largest number in an array
let numbers = [10, 20, 5, 30, 15];
let largest = numbers[0];
for(let i=1;i<numbers.length;i++){
    if(numbers[i] > largest){
        largest = numbers[i];
    }
}
console.log("The largest number is: " + largest);

//calculate the sum of all elements 
let sumOfElements = 0;
for(let i=0;i<numbers.length;i++){
    sumOfElements += numbers[i];
}
console.log("The sum of all elements is: " + sumOfElements);

//count even and odd numbers in an array
let evenCount = 0;
let oddCount = 0;
for(let i=0;i<numbers.length;i++){
    if(numbers[i] % 2 === 0){
        evenCount++;
    }else{
        oddCount++;
    }
}
console.log("Count of even numbers: " + evenCount);
console.log("Count of odd numbers: " + oddCount);

//search for an element using includes()
let searchElement = 20;
if(numbers.includes(searchElement)){
    console.log(searchElement + " is in the array");
} else {
    console.log(searchElement + " is not in the array");
}
//search for an element using loop
for(let i=0;i<numbers.length;i++){
    if(numbers[i] === searchElement){
        console.log(searchElement + " is found at index " + i);
        break;
    }
}
//remove duplicate values
let arrayWithDuplicates = [1, 2, 3, 2, 4, 1, 5];
let uniqueArray = [];
for(let i=0;i<arrayWithDuplicates.length;i++){
    if(!uniqueArray.includes(arrayWithDuplicates[i])){
        uniqueArray.push(arrayWithDuplicates[i]);
    }
}
console.log("Array with duplicates: " + arrayWithDuplicates);
console.log("Array without duplicates: " + uniqueArray);

//if(!uniqueArray.includes(arrayWithDuplicates[i])) 
//The above line checks if the current element of arrayWithDuplicates is not already present in uniqueArray.
// If it is not present, it adds that element to uniqueArray, effectively removing duplicates.

//find the second largest number in an array
let array = [5,3,7,9,2];
//using bubble sort method to sort the array in descending order and then return the second element
function SecondLargest(arr) {
    for(let i = 0; i < arr.length; i++) {
        for(let j = i + 1; j < arr.length; j++) {
            if(arr[i] < arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }   
        }
    }
    return arr[1];
}
console.log("The second largest number is: " + SecondLargest(array));
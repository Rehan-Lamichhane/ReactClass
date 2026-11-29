//push and pop can be both inplace as well as we can create new varible to assign it

const students = ["Ram","Hari","Sita"]
console.log("Original array: "+ students)

students.push("Shyam") //add elements to the last of array
console.log("shyam pushed to array: "+ students)

students.pop() //no parameter needed as it removes the last element
console.log("Poped array: "+ students)

students.unshift("Krishna") //add elements to the start of the array
console.log("Unshifted array: "+ students)

students.shift()    // removes element from the start
console.log("First Element removed: "+students)

//slice(copy)   splice(cut)   returns sub array
//slice returns new array with modified data
//splice modifes original array

sliced_std = students.slice(0,2) //end index excluded
console.log("Unsliced students: "+students)
console.log("Sliced Array: "+sliced_std)

console.log("Unspliced array: "+students)
students.splice(2,2) //inplace as well as returns: splice(start,length)
console.log("Spliced array: "+students)

const prices = [100,200,300]
const result = []
//result = [110, 210, 310]

for (p of prices){
    result.push(p+10)
}
console.log(result)

//map is higher order function
const mapped_price = prices.map((value)=>{return value+10})
console.log(mapped_price)



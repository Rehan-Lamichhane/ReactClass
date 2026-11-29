// for(let i=0;i<10;i++){
//     if(i%2){
//         console.log(i);
//     }
// }

for(let i=0;i<10;i++){
    if([]){
        console.log(i);
    }
}
//iife function
(function(){
    console.log("iife",6+7);
    return 6+7;
})();

//arrow function
const funce= (a, b)=>{
    return a+b;
}
console.log("Arrow function:", funce(5,6));
import express from 'express';
const student = [{
    name:"Rehan Lamichhane",
    id:23120185,
    address:"Kathmandu, Nepal"
},
{
    name:"Abjimad",
    id:23445,
    address:"Kavre,Nepal"
}]  

const app = express();

app.get("/",(req,res)=>{
    res.send("Welcome to my first express server");
})
app.get("/student",(req,res)=>{
    res.json(student);
})


app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000"); 
    //console.log terminal ma matra dekhauxa, browser ko console ma dekkenina

});
// console.log("Hello World")
// console.error("Warn")
// alert("Good Morning")
// document.write("Welcome to Javascript")


const pi = 3.1412
console.log(typeof (pi))
console.log(pi)

var myname
myname = "John"

let profession = "Trainer"
profession = "FSD Trainer"
console.log(profession)

var myname = "Joseph"
console.log(myname)

console.log(100 / 4)
console.log(10 % 5)
console.log(2 ** 3)

let a = 2
a += 3
console.log(a)

let b = 10
b *= 5
console.log(b)

let flag1 = true
let flag2 = false
console.log(flag1 || flag2)//OR
console.log(flag1 && flag2)//AND
console.log(!flag1)//NOT
console.log(flag1 == flag2)//COMPARE



//Logical Statements
let c = 10
let d = "10"
console.log(c == d)//COMPARISON OF VALUE
console.log(c === d)//COMPARISON OF VALUE AND THE TYPE
console.log(c > d)
console.log(c >= d)

console.log((flag1 != flag2) || (2 == 3))


//Conditional Statements
//======================
let x = 10
let y = 20

if (x > y) {
    console.log(`${x} is greater than ${y}`)

}
else if (x < y) {
    console.log(`${x} is less than ${y}`)
}
else {
    console.log(`${x} is equal to ${y}`)
}


//Time

let time = new Date().getHours()

if (time < 12) {
    console.log("Good Morning")
}
else if (time >= 12 && time < 16) {
    console.log("Good Afternoon")
}
else {
    console.log("Good Evening");

}


//for Loop

// let sum = 0
// for(let i=0;i<=10;i++){

//     if (i%2==0) {
//         sum  += i
//     }
// }
// console.log(sum)



//Reference Types
//================
//Objects
let student = {
    name: "Hari",
    age: 22,
    hobby: "Singing"
}
console.log(student)
console.log(student.name)


//Arrays
let seasons = ['Winter', 'Summer', 'Rainy', 'Autumn']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])
for (i = 0; i < seasons.length; i++) {
    console.log(seasons[i]);

}


//functions

// function SumOfEvenNumber(n) {
//     let sum = 0
//     for (let i = 0; i <=n ; i++) {

//         if (i % 2 == 0) {
//             sum += i
//         }
//     }
//     //console.log(sum)
//     return sum
// }
// let n = 50
// const output = SumOfEvenNumber(n)
// console.log(output);


function Eligible(age){
    if(age<18){
       // console.log("Not Eligible")
       return "Not Eligible"
    }
    else{
        //console.log("Eligible")
        return "Eligible"
        
    }
    //return age
}
let age = 20
//const output1 = Eligible(age)
console.log(Eligible(age));



//array of objects

const employee = [
    {name:"james",age:28},
    {name:"Alice",age:25},
    {name:"Stephen",age:24}
]
//forEach
employee.forEach(display)

function display(val){
    //console.log(val)
        console.log(val.name)

    
}



let numbers = [10,20,30,40,50]

numbers.forEach(display1)

function display1(val1){
    console.log(val1+5)
    
}


//arrow function

// function add(a,b){
//     return a+b
// }
//convert above it into arrow function
// const add = (a,b) => {
//     return a+b
// }

//make it more consize
const add = (a,b) =>  a+b
console.log(add(5,9));

const SumOfEvenNumber = (n) =>{
    let sum = 0
    for(i=0;i<=n;i++){
        if (i % 2 == 0) {
            sum += i
        }
    }
    return sum
}
console.log(SumOfEvenNumber(20));


document.getElementById("demo").innerText = "Hello World"
const m = document.getElementsByClassName("intro")
document.getElementById("demo").innerHTML = `The first paragraph (index 0) with class = "intro" is `+ m[0].innerHTML


const o = document.querySelector("#output")
o.textContent = "Hello RIT"



function displayDate(){
    document.getElementById("demo").innerHTML = Date()
}
// 12 swap numbers  VVIP

var a = 5;
var b = 10;

// a = a+ b;// 15;
// b = a -b;// 5
// a = a -b // 10

// a = a ^ b; // 5 + 10 = 15;
// b = a ^ b;//  15 - 10 = 5
// a = a ^ b;// 15 - 5 = 10

// [a,b] = [b,a]

// ---- third variable

//  var temp = a; // 5
//      a = b;   // 10
//      b = temp; // 5

// console.log(a,b)

// 13 Functions

// --- regular functions

// function s(){
//     console.log("hello world")
// }
// s();

// function p(a,b){
//     console.log(a,b)
// }
// p(5,4)

// function s(){ "hello world RF"}
// console.log( s() )

// var c = function(){console.log("hello function expressions")}
// c();

// --- arrow function

// var s = ()=> {
//     console.log("hello AF")
// }
// s();

// var p = ()=>  "hello world"
// console.log(p() )

// --- anonymous functions

// var a = function(){ console.log("anonymous functions")};
// a();

// ---- IIFE functions

// (function(){console.log("hello world IIFE")})()

// !function(){console.log("hello world IIFE 02")}()

//  14 DOM

// document.write("hello world")

// document.getElementById("demo").innerText = "<h1> hello world inner world </h1>"
// document.getElementsByClassName("h1")[0].innerText = "hello world";

// function s() {
//   var ab = document.getElementById("demo");
//   ab.innerHTML = "hello world";
//   ab.style.backgroundColor = "red";
//   ab.style.border = "1px solid black";
// }

// function p() {
//   var ab = document.getElementById("demo");
//   ab.innerHTML = "";
//   ab.style.backgroundColor = "";
//   ab.style.border = "";
// }

// function sp() {
//   var ab = document.getElementById("demo");
//   if (ab.innerHTML === "") {
//     ab.innerHTML = "hello world";
//     ab.style.backgroundColor = "red";
//     ab.style.border = "1px solid black";
//   } else {
//     ab.innerHTML = "";
//     ab.style.backgroundColor = "";
//     ab.style.border = "";
//   }
// }

// function asp() {
//   var ab = document.getElementsByClassName("h1")[0];
//   console.log(ab.style.color)
//   if (ab.style.color === "" || ab.style.color === "black" ) {
//     ab.style.color = "white";
//     ab.style.backgroundColor = "black";
//   } else {
//     ab.style.color = "black";
//     ab.style.backgroundColor = "white";
//   }
// }

// 15 Object

// var a = new Object("hello","45");
// console.log(a, typeof a)

// var obj = { 
//     "name": "akash",
//     "age" : 43,
//     "full name":"atif javed",
//     "skills":["Html","css","javascript"],
//     "asp":function(){
//         // console.log("my name is " + this.name + "and my skill is " + this.skills[0])
//         console.log   (`my name is ${this.name} and my skill is ${this.skills[0]}`)
//     } 
// };
// a.name = "atif"
// a["full name"] = "atif asalm"

// obj.asp()

// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))

// var a = `abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra
// abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra abra ka dabra`
// console.log(a)

// var obj1 = {
//     name:"ashutosh",
//     age : 29
// }

// var obj2 = {
//     name:"atif",
//     skills: ["html","css","javascript"]
// }
// console.log(Object.assign(obj1,obj2))

// function s(a){
//     return a
// }
// console.log(s(45))

// var ab = (a)=> a

// console.log(ab(33))
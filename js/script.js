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

(function(){console.log("hello world IIFE")})()

!function(){console.log("hello world IIFE 02")}()
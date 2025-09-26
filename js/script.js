// 12 swap numbers  VVIP

// var a = 5;
// var b = 10;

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



//    [9,5,4,3,2,8] assanding and decsending order.... without using sort
//    method


// var values = [1, 3, 2, 4, 5, 7, 8, 6, 9];
// function ascending(arr){
//   var done = false;
//   while (!done){
//     done = true;
//     for( var i = 1; i < arr.length; i++){
//       if( arr[i-1] < arr[i]  ){
//         done = false;
//         [arr[i-1],arr[i]] = [arr[i], arr[i-1]]
//       }
//     }
//   }
//   console.log(arr)
// }
// ascending(values)

// 16 error handling - exception handling 

// console.log(b)

// console.log(a)
// try {
//   console.log(b)
  
// } catch (error) {
//   console.log("hello wrold")
// }

// 17 rest operators 

// var arr1 = [1,2,3,4];
// var arr2 = [5,6,7,8,9];
// console.log([...arr1, ...arr2]);

// 18 small & great number 

// var arr = [3,2,5,4];

// var fmin = Math.min.apply(null, arr)

// console.log(fmin)

// arr.splice(arr.indexOf(fmin),1) ;
// console.log(arr)

// var smin = Math.min.apply(null, arr)

// console.log(smin)

// console.log(smin)


// var arr = [1,2,3,5,4];

// var asc = arr.sort()

// var tmin = arr.slice(2,3);

// console.log(tmin);

// 18 rest and spread operators  

// var arr = [3,4];
// var arr2 = [1,2];

// var arr3 = [...arr, ...arr2]

// console.log(arr3, typeof [...arr,...arr2])

// var max = Math.max(...arr3);

// var d = [...arr3]
// console.log(d)


// console.log(max, typeof max)

// arr3.splice(arr3.indexOf(max),1);

// var max2nd = Math.max(...arr3)

// console.log(max2nd)

// 19 pass by value / pass by reference 

// var a = 10;

// var b = a; // 10

// a = 20;
// console.log(a, b )

// var arr1 = [];

// var arr2 = arr1;

// arr1[0] = 10;

// console.log(arr1, arr2 )

// 20 shallow copy / deep copy 

// var arr1 = [1,2,[3]];

// var arr2 = arr1; // Pass by reference

// var arr2 = [...arr1] // pass by value
// var arr2 = Array.from(arr1) // pass by value

// var arr2 = JSON.parse(JSON.stringify(arr1))

// arr1[0] = 10;
// arr1[2][0] = 30

// console.log(arr1,arr2)

// var obj1 = {
//     name:"afsana",
//     age: 50,
//     skills:{html: "intermediate", css:"basic"}
// }

// var obj2 = obj1;
// var obj2 = {...obj1}
// var obj2 = Object.assign({},obj1)

// var obj2 = JSON.parse(JSON.stringify(obj1))

// obj1.age = 23;
// obj1.skills.css = "advance"

// console.log(obj1, obj2)


var arr1 = ["a","b",{html:"abc",css:"advance",reactjs:["basic","intermediate","advance"]},"d"]

// change the value of basic which is in reactjs array startup

var obj1 = {
    name:"atif",
    age: 20,
    Skills:["html","css","javascript","reactjs"]
}

// add skill of nodejs in skill key;





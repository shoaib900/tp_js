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

// var arr1 = ["a","b",{html:"abc",css:"advance",reactjs:["basic","intermediate","advance"]},"d"]

// change the value of basic which is in reactjs array startup

// var obj1 = {
//     name:"atif",
//     age: 20,
//     Skills:["html","css","javascript","reactjs"]
// }

// add skill of nodejs in skill key;

// 21 callback function - heighr order functions

// function s(){
//     console.log("cb function")
// }

// function p(cb){
//     console.log("heighr order function ...")
//     cb();
// }
// p(s);

// 22 forEach - map methods

// var arr = ["apple","banana","mango"]

// var foreach = arr.forEach((item)=>{
//     // return item
//     console.log(item)
// })

// console.log(foreach)

// var arr = ["apple","banana","mango"]

// var map1 = arr.map((item)=>{
//     // return item
// })

// console.log(map1)

// 23 Promises -- fullfilled, reject, pending;

// var pro = new Promise( function(res,rej){
//     var a = 10
//     if( a=== 10){
//         res("resovle needed");
//     }else{
//         rej("error");
//     }
// })

// var pro = new Promise((res, rej) => {
//     var b = fetch("https://jsonplaceholder.typicode.com/todos/10");

//   if(b != ""){
//       console.log(b)
//       res()
//   }else{
//     console.log(b)
//       rej()
//   }
// }).then(b => console.log(b))
// .then( data => console.log(data.json()))



// var b = fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then(data => { return data.json() })
//   .then(res => console.log("data",res ))

/// ***Assignment***
// var text = "";
// var fruits = ["apple","banana","grapes"]
// fruits.map(function (item,index){
//     text += `<p> ${index} : ${item} </p>`
// })
// document.getElementById("list").innerHTML = text
// *******

// var p = new Promise(function(res,rej){
//      var a = 11;

//      if(a == 10){
//         res("your value is 10 accurate")
//      }else{
//         rej("no")
//      }
// })
// console.log(p)

// p.then( data => console.log(data))
// p.catch( error => console.log(error))


// fetch(" ")
// .then(response => response.json() )
// .then(json => console.log(json))
// .catch( error => console.log("error",error))


// 24 sunchronous  and asynchronous

// setTimeout(function(){
//     console.log("a");
// },1)

// setTimeout( function(){
//     console.log("alibaba")
// },0)

// console.log("b");
// console.log("C")

// setInterval(() => {
//     console.log("hello atif")
// }, 1000);

// 25 recursion   5! = 5 * 4 * 3 * 2 * 1

// function factorial(n){

//     if(n === 0 || n === 1){
//         return 1
//     }else{
//         return n * factorial(n-1)
//     }
// }

// console.log(factorial(5))

// Assignments

// var arr = [1,1,2,3,4,5,6,7,8,9,10]
// var duplicate = false;
// var data = [];

// for(var i=1;i<=arr.length;i++){
//     if( arr[i] === arr[i-1]){
//         data += arr[i]
//         duplicate = true;
//     }else{
//         duplicate = false
//     }

// }
// console.log("same data is ",[...data])


// var arr = [1,2,3,4,5];
// function sumArray(arr,index = 0){
//     if(index == arr.length){
//         return 0
//     }else{
//         return arr[index] + sumArray(arr, index + 1)
//     }
// }

// console.log(sumArray(arr))


// 26 OOPs Object Oriented Programming 
// class , object , abstraction, encapsulation, inheritance,
// polymorphism, 

// class Animal{
//     // setter / getter method ;
//     setName(name,age){
//         this.name = name;
//         this.age = age
//     }
//     getName(){
//         return this.name + " " + this.age;
//     }
// }

// var obj1 = new Animal();
// obj1.setName("atif",23);
// console.log(obj1.getName() )

// var obj2 = new Animal();
// obj2.setName("muzammil",25);
// console.log(obj2.getName() )

// class Animal{
//     // constructor method ;
//     constructor(name,age){
//         this.name = name;
//         this.age = age
//     }
//     getName(){
//         return this.name + " " + this.age;
//     }
// }
// var obj1 = new Animal("asim",22);
// console.log(obj1.getName() )

// var obj2 = new Animal("Nuraiz",22);
// console.log(obj2.getName() )

// 01 abstraction / encapsulation

// class Employee{
//     constructor(name,age,salary){
//         this.name = name ;
//         this.age = age ;
//         this.salary = salary;
//     }

//     getData(){
//         var netSalary = this.salary + 10000
//         return `${this.name} ${this.age} ${netSalary}`
//     }
//     getEmployee(){
//         return {
//             name: this.name,
//             age: this.age,
//             salary: this.getPaidSalary()
//         }        
//     }
//     getPaidSalary(){
//         return  `${this.salary * 1.5}`
//     }
// }

// var obj = new Employee("nuraiz",23,390000)
// console.log(obj.getData() )

// console.log(obj.getEmployee())

// 03 inheritance 
// class Parent{
//     data(){
//         return "hello parent"
//     }
// }

// class Child extends Parent {
//     data1(){
//         return "hello child"
//     }
// }

// var ch = new Child();
// console.log(ch.data() )

// 04 polymorphism 

class Shape {
    data(){
        return "hello shape"
    }
}

class Ractangle extends Shape{
    data(){
        return "hello Ractangle"
    }
}

class Circle extends Shape {
    data(){
        return "hello circle"
    }
}

// var obj = new Shape();
var obj = new Circle()
console.log(obj.data() )

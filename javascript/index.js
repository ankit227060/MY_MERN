// console.log("hello world")

// redeclare and updation is possible
// var a = 10;
// var a = 20;
// console.log(a);

// let a; // declaration
// a = 15; // initialization
// let b = 15; // declaration and initialization

// updation is possible but no redeclaration
// let a = 20;
//  a = 30;
// console.log(a);

// no redeclaration and reupdation
// const adharid = 242404322;
// adharid = 57545685353;
// console.log(adharid);

// Operators:-
// arithmetic operators
// let div = 8*2;
// console.log(div)

// assignment operators
// let a = 5;
//  a += 10;
// console.log(a)

// logical operators
// console.log(2 && 2)
// console.log(0 && 2)
// console.log(-1 || 2)
// console.log(0 || 2)

// unary operators
// let count = 5;
// count++;
// console.log(count)

// ternary operator
// console.log((4>9) ? "true":"false");

// comparison operators
// let con = 4 != 7;
// console.log(con)
// let conn = 4 === '4';
// console.log(conn)

// Datatypes:-
// let num = 10;
// console.log(typeof(num))

// let str = 'hello';
// console.log(typeof(str))

// let bool = true;
// console.log(typeof(bool))

// let a = null;
// console.log(a)

// let b;
// console.log(b)

// let a = Symbol("hello")
// console.log(a)

// let big = BigInt(12345)
// console.log(big)

// Object:-Store data in key-value pairs
// const stdinfo = {
//     name : 'sami',
//     rollno : 3223,
// }
// console.log(stdinfo.name)

// array of object
// const student = [
//     {
//         Name : "saumya",
//         id : 10,
//         rollno : 25556,
//     },
//     {
//         Name : "sami",
//         id : 11,
//         rollno : 35556,
//     },
//     {
//         Name : "saum",
//         id : 10,
//         rollno : 33556,
//     },
// ]
// console.log(student[0].Name)

// for in- for object
// let obj = {
//     name:"sami",
//     rollno: 1344,
// }
// for(let val in obj){
//     console.log(obj[val]);
// }

// for of- for array
// let arr = [46,25,242,45]
// for(let val of arr){
//     console.log(val)
// }

// Array:- Can store different type in js only
// let arr = [2,'sami',true,{name:'saumya'},22]
// console.log(arr[3]);
// arr.push(100)
// arr.pop()
// let newarr=arr.concat(25,56,2)
// let ret = arr.indexOf(22)
// let newarr = arr.join()
// console.log(newarr)
// console.log(arr.length)
// console.log(arr.reverse())
// let newarr = arr.slice(1,4)
// console.log(newarr);

// array using loop
// let arr = [65,34,75,48,4,2,55]
// for(i=0 ; i < arr.length ; i++){
//     console.log(arr[i])
// }

// spread operator in array
// let arr1 = [1,2,3,4,5]
// let arr2 = [4,5,7,6,8]
// console.log(...arr1,...arr2); //spread operator

// rest operator
// function sum(a,b,...num){ //rest operator
//     console.log(num[0]);
//     // let total = a+b+c;
//     // console.log(total)
// }
// sum(4,5,6);

// De-structuring of object
// let obj={
//     name :"sami",
//     id : 4576,
//     subjects : "maths,science,english",
// }
// function fun({name,id,subjects}){
//     let subArray = subjects.split(",")
//     console.log(subArray)
// }
// fun(obj);

// foreach function in array(does not return array)It is used to iterate over array elements
// let arr = [3,5,78,79,89]
// arr.forEach(function (val){ // call back function
//     console.log(val);
// })

// map function in array(it does return a new array)
// let arr = [4,56,6,4,44,3]
// // const newarr = arr.map((val) => val +=5) // using arrow function
// const newarr = arr.map(function (val){
//     console.log(val)
//     return val
// })
// console.log(newarr)

// filter function in array(return new array on specific conditions)
// let arr = [2,5,6,55,27]
// const newarr = arr.filter((val) => val<27) // using arrow function
// const newarr = arr.filter(function (val){
//     if(val<27)
//         return val
// })
// console.log(newarr)

// Reduce function in array
// let arr = [1,5,4,7,66,3]
// // const newarr = arr.reduce((acc,cur) => acc+cur)
// const newarr = arr.reduce((accumulator,currentvalue) => {
//     accumulator += currentvalue
//     return accumulator
// })
// console.log(newarr)

// // Function:-
// function fun(val1,val2,name){
//     let sum = val1+val2
//     // console.log(name,sum);
//     return sum;
// }
// // fun(2,5,"sami")
// console.log(fun(2,5,"sami"));
// // fun(12,10,"rohit")
// console.log(fun(12,10,"rohit"))

// Control flow:-
// if-else
// let age = prompt("Enter your age:");

// if(age >= 18){
//     alert("You are eligible for voting")
//     // console.log("You are eligible for voting");
// }
// else{
//     alert("You are not eligible for voting")
//     // console.log("You are not eligible for voting");
// }

// switch case
// const num1 = Number(prompt("Enter first number:"));
// const num2 = Number(prompt("Enter second number:"));
// const expression = prompt("Enter operator (+, -, *, /):");
// let result;
// switch(expression){
//     case '+': result= num1 + num2;
//     break;
//     case '-': result= num1 - num2;
//     break;
//     default: result= "choose correct operator";
// }
// alert(result);

// loops
// for loop
// for(let i = 1;i<= 5;i++){
//     console.log(i)
// }

// nested for loop
// for(let i=1;i<=5;i++){
//     str =''
//     for(let j=1;j<=i;j++){
//         str += '*'
//     }
//     console.log(str)
// }

// while
// let i = 1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// do while
// i = 1;
// do{
//     console.log(i);
//     i++;
// }while(i<=5)

// Scope:-(var is global and let,const is block)
// {
//     let name = "Sami" //block scope
//     console.log(name);
// }
// {
//     var name1 = "saumya" //global scope
// }
// console.log(name1)
// function hello(){   // function scope
//     let name = "rohit"
//     console.log("hello world");

//     function hello1(){
//         const name2 = "sharma"
//         console.log(name)

//         {
//             console.log(name2)
//         }

//     }
//     hello1()

// }
// hello()

// hoisting:-means accessing variable before its initialization
// console.log(a);
// var a = 50;

// console.log(fun());
// function fun(){
//     console.log("fun1")
// }

// arrowfun()
// const arrowfun = () =>{
//     console.log("arrow function");
// }

// Callback:-when a function is passed as a argument in another function
// function one(fn){ // Parameter
//     console.log("fun one");
//     fn();
// }
// function two(){
//     console.log("fun two");
// }
// one(two) // Argument

// function add(a,b){
//     console.log(a+b);
// }
// function sub(a,b){
//     console.log(a-b);
// }
// function arethmetic(a,b,fn){
//     fn(a,b);
// }
// arethmetic(3,5,sub)

// Closure:-Combination of function bundles together with reference to its lexical environment
// function makefun(){
//     const name = "mozilla"
//     function displayname(){
//         console.log(name);
//     }
//     return displayname
// }
// const myfun = makefun();
// myfun();

// Coercion:-type coversion (implicit and explicit)
// let a = 2;
// let b = Number('4');
// let c = a+b;
// console.log(typeof c);

// console.log("255"-5);
// console.log("23hello" - 5);
// Symbol("hello")-5 // type error
// console.log(5-true);// true returns 1
// console.log(5-false);// false returns 0
// console.log(null-true);
// console.log(undefined-false)
// console.log(undefined - NaN); // undefined returns NaN
// console.log(undefined - null); // null returns 0

// Dom:-it's a tree-like structure
// const heading = document.getElementById('heading')
// heading.innerText = "from js file"
// console.log(heading.innerText); // it returns text only it does not return hidden text provided in css
// const heading = document.getElementsByClassName('hello')
// heading[0].innerText = "<i>hello</i>"
// console.log(heading[0].innerHTML); // it returns text with html tags also

// const heading = document.getElementsByTagName('h1')
// console.log(heading[1].textContent); // it returns text and hidden elements also of css

// const heading = document.querySelectorAll("h1")
// console.log(heading);
// const heading = document.querySelector("h1")
// heading.style.backgroundColor = "red"
// heading.style.border = "1px solid black"
// heading.style.borderRadius = "10px"
// console.log(heading);

// heading.setAttribute("class" ,"hello hello1")
// heading.setAttribute("style" ,"background-color: red ")
// heading.removeAttribute("id")

// const newTag = document.createElement("p")
// newTag.setAttribute("id","para")
// newTag.innerText = "Paragraph tag";
// console.log(newTag);
// const body = document.getElementsByTagName("body")
// body[0].append(newTag)
// console.log(newTag);

// let data = ["monitor","laptop","mic","mouse","keyboard"]

// const ul = document.getElementById("specs");
// for(let i=0;i< data.length;i++){
//     const litag = document.createElement('li')
//     litag.style.backgroundColor = "pink"
//     litag.style.margin = "5px"
//     litag.style.padding = "5px"
//     litag.style.borderRadius = "5px"
//     litag.style.textAlign = "center"
//     litag.style.listStyleType = "none"
//     litag.innerText = data[i];
//     ul.append(litag)
// }

// Event handler:-
// const btn = document.getElementById("btn")
// btn.onclick = ()=>{
//     console.log("hello from js file");
// }
// btn.onclick = ()=>{
//     console.log("hello from js file 2");
// }

// Event listener:-
// const btn = document.getElementById("btn")
// btn.addEventListener('click', ()=> {
//     console.log("hello from js");
// })
// btn.addEventListener('click', ()=> {
//     console.log("hello from js 2");
// })

// const btn = document.getElementById("btn")
// const body = document.querySelector("body")
// btn.addEventListener('click',(e)=>{
//     // e.target.innerText = "submitted"
//     // console.log(e.target)
//     // body.style.backgroundColor = "pink"
//     // alert("hello !")
//     // confirm("color change?") // return true or false
//     const ischange = confirm("color change?")
//     if(ischange){
//         const colorname = prompt("which color");
//         console.log(colorname);
//         body.style.backgroundColor = `${colorname}`
//     }
// })

// const submit = document.getElementById("submit")
// const colorname = document.getElementById("colorname")
// const body = document.querySelector("body")
// console.log(submit);
// submit.addEventListener("click",(e)=>{
//     e.preventDefault();
//     // console.log(e)
//     body.style.backgroundColor = `${colorname.value}`
//     console.log(colorname.value)
// })

// const colorname = document.getElementById("colorname")
// let p = document.createElement("p")
// colorname.addEventListener("input",(e)=>{
//     e.preventDefault();
//     // console.log(colorname.value);
//     // const p = document.createElement("p")
//     // p.innerHTML = colorname.value
//     // document.body.append(p)
//     p.innerText = colorname.value
//     document.body.appendChild(p)
// })

// const btn = document.querySelector("#btn")
// function random(number){
//     return Math.floor(Math.random()*(number + 1))
// }
// btn.addEventListener("click", ()=>{
//     const rndcol = `rgb(${random(255)} ${random(255)} ${random(255)})`
//     document.body.style.backgroundColor = rndcol;
// })
// or
// const r = ()=> Math.floor(Math.random()*256)
// document.getElementById('btn').addEventListener('click',()=>{
//     document.body.style.backgroundColor = `rgb(${r()},${r()},${r()})`
// })

// Event propagation:-event capturing(true) and event bubbling(false)
// const maindiv = document.getElementById("maindiv")
// const box = document.getElementById("child1")
// box.addEventListener('click',()=>{
//     console.log("box")
// })//event bubbling
// maindiv.addEventListener('click',()=>{
//     console.log("main box")
// },false)//event bubbling
// document.body.addEventListener('click',()=>{
//     console.log("body")
// },true)//event capturing

// SetInterval:-It will go on like a loop
// setInterval(callback function , time in mili sec)
// function hello(){
//     console.log("hii")
// }
// setInterval(hello,500)

// Ex. of setInterval:-
// const body = document.getElementsByTagName("body");
// function colorChange(){
//     let colorString = "0123456789abcdef";
//     let color = "";
//     for(let i = 0;i<6;i++){
//     let randNum = Math.floor(Math.random()* colorString.length);
//     color = color + colorString[randNum];
//    }
//    body[0].style.backgroundColor = `#${color}`
// }
// setInterval(colorChange, 1000);

// SetTimeout:-It will stop after execution and it is also async
// setTimeout(function (){
//     console.log("set timeout");
// },2000)

// Ex.1 of setTimeout:-
// console.log("Step 1");
// console.log("Step 2");
// for(let i = 0; i<10000000000; i++){
// }
// console.log("Step 3");

// Ex.2 of setTimeout:-
// function fun(){
//     console.log("starting fun");
//     setTimeout(function hello(){
//         console.log("text 1")
//     },4000);
//     setTimeout(function hello(){
//         console.log("text 2")
//     },3000);
//     setTimeout(function hello(){
//         console.log("text 3")
//     },);
//     console.log("ending fun");
// }
// fun()

// Callback function:-
// problem->1. inversion of control:-means loose of control from the code ,here the functions are loosing their control from their code to the result variable
// function searchFood(item,cb){
//     console.log("searching for food",item,"....");
//     setTimeout(function timer1(){
//         let data = `list of ${item}`;
//         cb(item,data)
//     },3000)

// }
// function orderFood(item,cb2){
//     console.log("select",item);
//     setTimeout(function timer2(){
//         let id = Math.floor(Math.random() * 999999);
//         cb2(id);
//     },4000)
// }
// function payment(item,id,cb3){
//     console.log(`payment created for ${item} for id no.`,id)
//     setTimeout(function timer3(){
//         let status = true;
//         cb3(status)
//     },6000)
// }
// // // problem->2.callback hell
// let result = searchFood("burger", function fun1(item, data){
//     console.log(data);
//     orderFood(item, function fun2(Id){
//         console.log("order created successfully with id no.",Id)
//         payment(item,Id, function fun3(response){
//             console.log("payment successfull with status",response)
//         })
//     })

// });

// Promise:-Promise represents the eventual completion or failure of an asyn operation.
// const promise1 = Promise.resolve("promise resolved")
// console.log(promise1)
// function isdata(item){
//     return promise1 = new Promise(function fun1(resolve, reject){
//         // console.log("inside promise");
//         if(item){
//             resolve("promise resolve")
//         }else{
//             reject("promise rejected")
//         }
//     })
// }
// let result = isdata("hello")
// result.then(function success(result){
//     console.log(result);
// }, function reject(error){
//     console.log(error)
// })

// Promise methods:-
// function api1(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res("api1")
//         },5000)
//     })
// }
// function api2(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res("api2")
//         },7000)
//     })
// }
// function api3(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             // res("api3")
//             rej("rejected")
//         },2000)
//     })
// }
// let x = Promise.all([api1(),api2(),api3()]).then((data)=>{
//     console.log(data);
// }).catch(error=>{
//     console.log(error)
// })
// let y = Promise.allSettled([api1(),api2(),api3()]).then((data)=>{
//     console.log(data);
// }).catch(error=>{
//     console.log(error)
// })
// let z = Promise.race([api1(),api2(),api3()]).then((data)=>{
//     console.log(data);
// }).catch(error=>{
//     console.log(error)
// })
// let a = Promise.any([api1(),api2(),api3()]).then((data)=>{
//     console.log(data);
// }).catch(error=>{
//     console.log(error)
// })

// Solving the problem of inversion of control and callback hell by Promise
// function searchfood(item){
//     return new Promise(function fun1(res,rej){
//         console.log("searching start for",item, ".....");
//         setTimeout(function timer1(){
//             let data = `list of ${item}`;
//             res({item,data});
//         },3000);
//     });
// }
// function orderFood(item){
//     return new Promise(function fun2(res,rej){
//     console.log("select",item);
//     setTimeout(function timer2(){
//         let id = Math.floor(Math.random() * 999999);
//         res({id,item});
//     },4000)
//     })
// }
// function payment(item,id){
//     return new Promise(function fun3(res,rej){
//         console.log(`payment created for ${item} for id no.`,id)
//         setTimeout(function timer3(){
//             let status = true;
//             res(status)
//         },6000)
//     })
// }
// let result = searchfood("pizza")
//     .then(function consume1(item){
//         console.log(item.data)
//         return orderFood(item.item)
//     })
//     .then(function consume2(item2){
//         console.log("order created successfully with id no.",item2.id)
//         return payment(item2.item,item2.id)})
//     .then(function consume3(status){
//             console.log("Payment successfull with status",status);
//     });

// async await:-
// function pro(){
//     return Promise.resolve("hello")
// }
// async function fun1(){
//     let x = await pro()
//     // console.log(x)
//     return x
// }
// fun1().then((data) =>{
//     console.log(data);
// })
// let y = fun1()
//     console.log("end");

// solving the problem of inversion of control and callback hell using async await:-
// function searchfood(item){
//     return new Promise(function fun1(res,rej){
//         console.log("searching start for",item, ".....");
//         setTimeout(function timer1(){
//             let data = `list of ${item}`;
//             console.log(data);
//             res({item,data});
//         },3000);
//     });
// }
// function orderFood(item){
//     return new Promise(function fun2(res,rej){
//     console.log("select",item);
//     setTimeout(function timer2(){
//         let id = Math.floor(Math.random() * 999999);
//         console.log("order created successfully with id no.",id)
//         res({id,item});
//     },4000)
//     })
// }
// function payment(item,id){
//     return new Promise(function fun3(res,rej){
//         console.log(`payment created for ${item} for id no.`,id)
//         setTimeout(function timer3(){
//             let status = true;
//             console.log("Payment successfull with status",status);
//             res(status)
//         },6000)
//     })
// }

// async function orderfood(item){
//     let res1 = await searchfood(item);
//     let res2 = await orderFood(res1.item);
//     let res3 = await payment(res2.item,res2.id);
//     return res3
// }
// orderfood("burger")

// Error handling:-
// function searchfood(item) {
//     return new Promise(function fun1(res, rej) {
//         console.log("searching start for", item, ".....");
//         setTimeout(function timer1() {
//             let data = `list of ${item}`
//             // let data = null
//             if (data) {
//                 res({ item, data });
//             } else {
//                 rej(new Error("list is empty"))
//             }
//         }, 3000);
//     });
// }
// function orderFood(item) {
//     return new Promise(function fun2(res, rej) {
//         console.log("select", item);
//         setTimeout(function timer2() {
//             let id = Math.floor(Math.random() * 999999);
//             res({ id, item });
//         }, 4000)
//     })
// }
// function payment(item, id) {
//     return new Promise(function fun3(res, rej) {
//         console.log(`payment created for ${item} for id no.`, id)
//         setTimeout(function timer3() {
//             let status = false;
//             if(status){
//                 res(status)
//             }else{
//                 rej(new Error("payment rejected due to technical error",status))
//             }
//         }, 6000)
//     })
// }
// let result = searchfood("pizza")
//     .then(function consume1(item) {
//         console.log(item.data)
//         return orderFood(item.item)
//     })
//     .then(function consume2(item2) {
//         console.log("order created successfully with id no.", item2.id)
//         return payment(item2.item, item2.id)
//     })
//     .then(function consume3(status) {
//         console.log("Payment successfull with status", status);
//     },
//         // function reject(err){
//         //     console.log(err);
//         // }
//     )
//     .catch(function reject(err) {
//         console.log(err);
//     })
//     .finally(()=>{
//         console.log("always execute")
//     })

// Error handling try/catch:-
// function searchfood(item){
//     return new Promise(function fun1(res,rej){
//         console.log("searching start for",item, ".....");
//         setTimeout(function timer1(){
//             let data = `list of ${item}`;
//             console.log(data);
//             res({item,data});
//         },3000);
//     });
// }
// function orderFood(item){
//     return new Promise(function fun2(res,rej){
//     console.log("select",item);
//     setTimeout(function timer2(){
//         let id = Math.floor(Math.random() * 999999);
//         console.log("order created successfully with id no.",id)
//         res({id,item});
//     },4000)
//     })
// }
// function payment(item,id){
//     return new Promise(function fun3(res,rej){
//         console.log(`payment created for ${item} for id no.`,id)
//         setTimeout(function timer3(){
//             if (item) {
//                 let status = true;
//                 res(status);
//             } else {
//                 let status = false;
//                 rej(new Error(`payment rejected due to missing item, status = ${status}`));
//             }
//         },6000)
//     })
// }

// async function orderfood(item){
//     try{
//         let res1 = await searchfood(item);
//         let res2 = await orderFood(res1.item);
//         let res3 = await payment(res2.item,res2.id);
//         console.log("payment successfull with status",res3);
//     }catch(err){
//         console.log(err)
//     }
// }
// orderfood("burger")

// Fetch api:-
// async function api(num1,num2){
//     try{
//         let response = await fetch(`https://apicodethread.cyclic.app/sum?a=${num1}&b=${num2}`)
//         let result = await response.json();
//         console.log(result);
//     }catch(err){
//         console.log("error")
//     }
// }
// api(3,7);

// Web storage api:- session and local storage
// document.getElementById("btn").addEventListener("click", ()=>{
// sessionStorage.setItem('hello','ji')
// let data = localStorage.setItem('store','1')
// let data = localStorage.getItem('store')
// let data = localStorage.removeItem('store')
// let data = localStorage.clear('hello')
// console.log(data);
// })
// document.getElementById("in").addEventListener("input",(e)=>{
//     localStorage.setItem('data',e.target.value)
//     document.getElementById('h1').innerText = localStorage.getItem('data')
// })
// document.getElementById('h1').innerText = localStorage.getItem('data')

// Oops:- Object and class
// let obj = {
//     username : "sami",
//     printName(){
//         console.log(this); // using this keyword we can access the whole object
//     }
// }
// obj.printName()

// New keyword:- it is used to create multiple objects using constructor function
// function Product(name,price){
//     this.name = name;
//     this.price = price;
//     return this;
// }
// let p1  = new Product("laptop",477778);
// let p2  = new Product("mouse",26736);
// console.log(p1);
// console.log(p2);

// Class:-
// class Product{
//     constructor(name,price){
//         this.name = name
//         this.price = price
//     }
//     productName(){
//         console.log(this.name)
//     }
// }
// let p1 = new Product("laptop",332124)
// let p2 = new Product("keyboard",222233)
// p1.productName()
// // console.log(p2);

// Prototype:-
// let arr = [1,5,7]
// let num = 21
// let x = {}
// // creating customized functions in the global prototype of object
// // x.__proto__.print = function(){
// //     console.log("hello from prototype");
// // }
// Object.prototype.print = function(){
//     console.log("hello from Object prototype");
// }
// Array.prototype.forArr = function(){
//     console.log("hello from array prototype");
// }
// arr.print()
// arr.forArr()
// function fun(){
// }
// fun.print()
// // console.log(arr);
// // console.log(num);
// // num.print()
// // console.log(x.__proto__);

// Example of prototype:-
// function Product(name,price){
//     this.name = name;
//     this.price = price;
// }
// let p1 = new Product("laptop",50000)
// let newProduct = {}
// newProduct.__proto__.print = function(){
//     console.log("hello from new product prototype");
// }
// Product.prototype.printPrice = function(){
//     console.log("hello from product prototype");
// }
// newProduct.print();

// Example of inheriting property from one another prototype:-
// let a1 = {}
// a1.hello = function(){
//     console.log("hello from a1");
// }
// let a2 = {}
// Object.setPrototypeOf(a2,a1)
// console.log(a1);
// console.log(a2);

// Call(),Apply(),bind() function:-
// let student = {
//     name: 'sami',
//     age: 21,
// }
// let student2 = {
//     name: 'saumya',
//     age: 20,
// }
// function printInfo(branch,cgpa) {
//     console.log(`name : ${this.name}, age : ${this.age}, branch : ${branch}, cgpa : ${cgpa}`);
// }
// printInfo.call(student2,'CSE','3.5') // it will borrow the method of student object and use it in student2 object
// printInfo.apply(student2,['IT','6.9'])// same as call but it takes array as an argument
// let newInfo = printInfo.bind(student2,'ECE','7.5') // bind returns a function
// newInfo()

// Inheritance:-
// let obj1 = {a:5}
// let obj2 = Object.create(obj1)
// obj2.b = 10
// console.log(obj2);

// example of inheritance without using class:-
// function Category(category){
//     this.category = category
// }
// Category.prototype.printHello = function(){
//     console.log("hello from category");
// }
// function food(name,price,category){
//     this.name = name,
//     this.price = price,
//     Category.call(this, category)
// }
// food.prototype = Object.create(Category.prototype)
// let f1 = new food("pizza",500,"veg")
// f1.printHello()
// // console.log(f1);

// example of inheritance using class:-
// class Category{
//     constructor(category){
//         this.category = category;
//     }
//     printHello(){
//         console.log("hello from category");
//     }
// }
// class Food extends Category{
//     constructor(name,price,category){
//         super(category)
//         this.name = name;
//         this.price = price;
//     }
// }
// let f1 = new Food("burger",900,"fast food")
// f1.printHello()
// // console.log(f1);
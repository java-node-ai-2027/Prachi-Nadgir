//var added into the window
//let cannot be added to the window
//var donot respect block it is functional scope
//brackets without primitives and with brackets references
//BigInt-> add n at the end of the value
//let a = 92222222n
//NUMBER_SAFE_MAX
//a+3n
//if in operations -> 1+"2"="12" due to type coercion js converts 1 the number into string cause js think that if any operand is string in a operation then the other remaining will also be converted into string but this is only case in when we use + operator
//!! use this before any value to check whether the value is true or false
// why NAN is a number -> cause js consider NaN as a failed numerical/number operation , NaN is a number only but its a failed operation
//use instanceof to check whether given variable belongs to a particular class(Arrays,Objects,Functions)
//instanceof is used with reference and typeof is use with primitive
// function getGrade(score){
//     if (score >= 90 || score <=100) return "A+"
//     else if (score >= 80 || score <=89) return "A"
//     else if (score >= 70 || score <=79) return "B"
//     else if (score >= 60 || score <=69) return "C"
//     else if (score >= 33 || score <=59) return "D"
//     else if (score >= 0 || score <=32) return "fail"
//     else return "invalid grades"

// }
// console.log(getGrade(99));
let formatted = true;
if (formatted) {
  console.log('The code is easy to read');
}
let message = "Hello World";
console.log(message);
// there are total 46 keywords in the js 
// break	case	catch
// continue	debugger	default
// else	export	extends
// function	if	import
// new	return	super
// throw	try	null
// void	while	with
// class	delete	finally
// in	switch	typeof
// yield	const	do
// for	instanceof	this
// var
// enum	implements	let
// protected	private	public
// await	interface	package
// implements	public

//  Brendan Eich, 1995 MOCHA-LIVESCRIPT DUE TO POPULARITY OF JAVA IT WAS NAMED JS  NETSCAPE DEVELOPER
//0o Octal no 
//0x or 0X HD
let completed = true;
let running = false;
let error = 'An error occurred';
let hasError = Boolean(error);
console.log(hasError);
console.log('"Numerical separator"')
const budget = 1_000_000_000;
console.log(budget);
console.log('"Number Example"')
let amount2 = 0.0000005;
console.log(amount2);
let amount1 = 5e-70; 
console.log(amount1);
let amount = 3.14e7;
console.log(amount);
let HC = 0X8F;
console.log(HC);
let OC = 0o777;
console.log(OC)
let counter = 120; 
counter = false;   
counter = "message"
console.log(Number.MAX_VALUE); // 1.7976931348623157e+308
console.log(Number.MIN_VALUE); //5e-324
console.log('a'/2); 
let S = "I'm also a valid string";
console.log(S);
let str = 'JavaScript';
str = str + ' String';
console.log(str)
let str1 = 'JavaScript';
str1[0] = 'P';
console.log(str1);
let s1 = Symbol();
let s2 = Symbol();
console.log(s1===s2);
console.log(Symbol() == Symbol()); 
console.log('"Strings"');
//charAt,//charAtCode//codePointAt
let text = "ABCDEFGH"
let char = text.charAt(0);
let c = text.indexOf('B')
console.log(c);
let d =text.includes('H')
console.log(d);
let char1 = text.charCodeAt(0);//0 to 65,535
let char2 = text.codePointAt(0);//  0 to 1,114,111
//not differ in english char, but it can differ in emojis or other languages letters
console.log(char);
console.log(char1);
console.log(char2);
let char3= text.at(2)
console.log(char3);

// concat
let str2 = "Java";
let str3 = "Script"
console.log(str2+str3);
console.log(str2.concat(" ",str3))
console.log(str2.toLowerCase(),str3.toUpperCase());
console.log(str2);


//slice
let text1 = "Apple, Banana, Kiwi";
let part = text1.slice(7, 13);
let part1 = text1.slice(-12, -6);
let part2 = text1.substring(-7, -13);
console.log(part)
console.log(part1)
console.log(part2)
console.log(JSON.stringify(part2)); 
console.log(part2.length);  


let sen = "Hi nice to meet you !";
let result = sen.isWellFormed();
console.log(result);

let sen1 = "Hi nice to meet you!\uD800\uDC00";
let result1 = sen1.isWellFormed();
console.log(result1);

let exm = "       Let's go for lunch after completing the work        "
console.log(exm.trim());
console.log(exm.trimStart());
console.log(exm.trimEnd());


let numb = 5;
let exmp = numb.toString();
let padded = exmp.padStart(4,"0");
console.log(exmp.padEnd(4,"x"));

console.log(padded);
let exmp1 = "Good Morning Good Day";
console.log(exmp1.repeat( 2 ))
console.log(exmp1.replace("Good","Nice"))
console.log(exmp1.replaceAll("Good","Nice"))
let Sp = "The quick brown fox.";
const myArr = Sp.split(" ");
console.log(myArr);

//blocking the main thread  
// function wait() {
//   let i = 2e9;
//   while (--i > 0);
// }

// wait();
// myDisplayer("Done!");







// 2^53 – 1.
// function rPS(user,computer){
//     if (user === computer) return "Draw"

//     if(user === "rock" && computer === "scissors") return user
//     if(user === "scissors" && computer === "paper") return user
//     if(user === "paper" && computer === "rock") return user

//     return computer

   


// }
// console.log(rPS("Scissors","Scissors"));
console.log("'Functions'");
// if we dont want the code to run immediately that time we can use function
console.log("sing");
console.log("way1 to write functions")
function sing(){
  console.log("singing");
}
sing()
console.log("way2 to write functions");
let fun = function(){
  console.log("dancing")
}
fun();
console.log("way3 to write functions");
let fnc = ()=>{
  console.log("arrow function")
}
fnc();
let add =(value1,value2)=>{
  //parameters
  console.log(value1+value2);

}
add(11,22)//arguements
//default parameter
function def(v1,v2){
  console.log(v1,v2)
}
def();
console.log("rest parameter")
function res(a,b,c,...val){
  console.log(a,b,c, val.join(" "));
}
res(1,2,3,4,5,6,7,8,9)
//return  and early return
function R(v){
  return 32+v
}
console.log(R(90))
function ER(){
  if(2>3) return 2
  else return 3
}
console.log(ER())


//first class function:the function that is treated like a value of a variable
let abcd = function(){
  //FCF
}
let abcde = function(val){
val();
}
abcde(function(){
})
//High order function-take function as a parameter or return a function
let abcdef= function(val){
val();
//OR
// return function(){
//   console.log("hof");
  
// }
}
abcdef(function(){
})
//or
// abcdef()()
//Pure and impure functions  such functions which do not affect the outsider value is PF and vice-versa IMF
let a = 11
function PF(){
  console.log("heheheh");
  }
  PF()
function IMF(){
  a++ ;
  console.log(a)
}
IMF()
//closure: such function which returns another function and make use of parent variable
function cls(){
  let p = 11
  return function(){
   console.log(p)
  }
}
console.log(cls())
//lexical scoping
function defg(){
  let a = 11
  function ijkl(){
    let b = 12
    function ij(){
      let c = 13
    }
  }
}
//IIFE -- IMMEDIATE INVOKE FUNCTION
(function(){
  console.log("hi")

})()
let multiply = (a,b)=>{return a*b}
console.log(multiply(10,20));

function getScores(...scores){
  let total = 0
  scores.forEach(function(val){
   total = total +val
  })
   return total
}
console.log(getScores(10,20,30,40,50))
//no return then it is undefined
//array
let arr = [1,2,3,4,5]; /*or let arr1 = new Array()*/
arr[3]=11
console.log(arr[3])
//Array Methods
arr.push(57)
console.log(arr)
arr.unshift(90)
console.log(arr)
arr.pop()
console.log(arr)
arr.shift()
console.log(arr)
arr.splice(2,2)
console.log(arr)

var b = 20 
var b = 30 
console.log(b)
{let c = 40
  var b = 30 
  console.log(c,b);
  c=20
  console.log(c);
  
  
// let c = 50
}
let y 
y= 30
// hi();
// function hi(){
//   console.log("hi");
  
// }
// c();
// let c =function(){

// }
// console.log(c);
let o = "orange"
let arrow = ()=>{
  let p ="prachi"
  console.log(p);
  
  function xyz(){
    let p = "parrot"
    console.log(p);
    
  }
  xyz()
} 
o = "org"
arrow()

console.log(o);
function task(v1,v2){
  console.log("perform task")
    console.log("perform task")
      console.log("perform task")
        console.log("perform task")
          console.log("perform task")
            console.log("perform task")
            return v1+v2
}
console.log(task());
// let v = (val)=>{
//    val();
//   //  or 
//    return function(){

//    }
// }

// v(function(){

// })
// (function(){

// })()
function rst(...val){
  console.log(...val);
  
  // console.log(a,b,c,val.join(" "));
  
}
rst(1,2,3,4,5,6,7,8)

//callback 
// function greet(name, callback) {
//   callback("Hello " + name);
// }

// function display(message) {
//   document.getElementById("demo").innerHTML = message;
// }

// greet("John", display);
//callback is a function that is given as argument to a function

//callback hell
/*step1(function(result1) {
  step2(result1, function(result2) {
    step3(result2, function(result3) {
      display(result3);
    });
  });
});*/
//Promises
// let promise = new Promise((resolve,reject)=>{
//   console.log("This is a promise");
//   resolve("success")
// })
function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      //resolve("success");
      reject("error")
    }, 2000);
  });
}
getData(123)

async function getAllData(){
  console.log("Getting Data 1....")
  await getData(1)
  console.log("Getting Data 2...")
  await getData(2)
  console.log("Getting Data 3... ")
  await getData(3)
}
getAllData()
//use of promise for fullfilled and reject state  

//promise.then((res)=>{....})  for fullfilled
//promise.catch((err)=>{....}) for rejection
const getPromise=()=>{
 return new Promise((resolve,reject)=>{
    console.log("I'M am promise");
     //reject("Network error");
    resolve("success");
   
  });
};
let promise = getPromise();
promise.then((res)=>{
  console.log("Promise Fullfilled",res)
})
promise.catch((err)=>{
  console.log("Promise Rejected",err)
})
function asynFun1(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("Some Data1")
    resolve("success")},4000)
  })
}
function asynFun2(){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      console.log("Some Data2")
    resolve("success")},4000)
  })
}
console.log("Fetching data1...")
let p1 = asynFun1();
p1.then(()=>{
  console.log("Some Data1")
  console.log("Fetching data2...")
  let p2 = asynFun2();
  p2.then(()=>{
    console.log("Some Data2")
  })
})
//Async and Await
//Async always returns a promise
async function hello() {
  console.log("Hello")
  
}
hello()
//await is used to pause the execution of surrounding async function until the promise is settled
function api(){
  new Promise((resolve,reject)=>{
    console.log("Data Fetching....")
    setTimeout(()=>{},4000)
    resolve(200);
  })
}
async function getApi(){
  await api();
}
getApi();
//JS OBJECTS  -> key value pairs
//objects r the collection of properties they can be added,modified and deleted, they can store both values and functions
//key value pairs r called as properties
//key functions pairs r called as methods
const car = {
  type: "Fiat",
  model: "500",
  color: "white"
};
const person={};
person.name="xyz"
person.age=100;
console.log(person)

const fruit = new Object({
  color:"blue",
  shape:"circle",
  seeds:"no-seeds"
})
console.log(fruit["color"])
console.log(fruit.shape)
console.log(JSON.stringify(fruit))

const course ={
  duration:"4 months",
  name:"AI",
  subjectDuration : function(){
    return this.name + " "+ this.duration;
  }
}
delete course.name;
console.log(course)
console.log(course.subjectDuration())   

const person1 = {
  firstName: "John",
  lastName: "Doe"
};
const myArray = Object.values(person1)
console.log(myArray)
console.log(myArray.toString())
let r = ("firstName" in person1);
console.log(r)
//nested objects
myObj = {
  name:"John",
  age:30,
  myCars: {
    car1:"Ford",
    car2:"BMW",
    car3:"Fiat"
  }
}
console.log(myObj.myCars)

const student={
  name:"abc",
  id : 1001,
  age: "17",
  func : function(){
    return this.name + " has the id " + this.id
  }
}
console.log(student.func())
student.intro = function(){
  return "hi i'm " + this.name + " and i'm " + this.age + " years young"

}
console.log(student.intro())

const fruits = {Bananas:300, Oranges:200, Apples:500};

let txt = "";
for (let [fruit, value] of Object.entries(fruits)) {
  txt += fruit + ": " + value + "  ";
}
console.log(txt)
//object constructor
function candidate(first,last,experience){
  this.first = first;
  this.last = last;
  this.experience = experience;
  // this.team = "soccer"
   
}
const c1 = new candidate("ab","yz","7 years")
const c2 = new candidate("cd","mn","8 years")
const c3 = new candidate("ki","ol","9 years")

console.log(c1,c2,c3)
c1.team = "basketball"
console.log(c1)

candidate.prototype.team = "chess"
console.log(c1.team,c2.team,c3.team)

function f(){
  return
}
console.log(f())

let myArr1 = [10,20,30,40]
let myArr2 = myArr1.map((val)=>val+2).filter((val)=>val>10);
console.log(myArr2)


let myArr3 = [6,12,18,24,30,36]
let myArr4 = myArr3.map((val)=>val/6).filter((val)=>val%2!=0).reduce((acc, val) => acc + val, 0)
console.log(myArr4)

//JS Math  
console.log(Math.E,Math.PI,Math.SQRT2 ,Math.SQRT1_2, Math.LN2,Math.LN10 ,Math.LOG2E,Math.LOG10E )  
console.log(Math.round(3.3),Math.ceil(7),Math.floor(7.8),Math.trunc(8.9),Math.pow(8,2),Math.min(100,-45,89,20,11),Math.max(200,89,23,11,90),Math.sign(-8),Math.sqrt(67),Math.random(),Math.abs(9.0))
//JS Maps  -> have size property,keys can be any datatype directly iterable
// const ch = new Map();
// ch.set('A',100);
// ch.set('B',200);
// ch.set('C',600);

// console.log(ch)

const ch = new Map([
  ['A',100],['B',200],['C',300]
])
console.log(ch)


ch.set('D',800);
ch.set('D',900);
ch.get('D')// returns its value

const chh = new Map([['A',100],
['B',200],
['C',600]]);
console.log(chh)
let t1 = ""
// chh.forEach((value,key)=>{
//   t1 += key + ' = ' + value 
// })
console.log(t1)

// for(const ele of chh.entries()){
//   t1 += ele;
// }
// console.log(t1)

// for(const ele of chh.values()){
//   t1+=ele;
// }
// console.log(t1)

for(const ele of chh.keys()){
  t1+=ele;
}
console.log(t1)

//object as key  
const colors = {name:"green"}
const series = {name:"from"}
const song = {name:"abcdefg"}
const ls = new Map()
ls.set(colors,200);
ls.set(series,5)
ls.set(song,1)
console.log(ls)

//maps method  
console.log(ch.size)
ch.delete('D')
console.log(ch.size)
ch.clear();
console.log(ch.size)
console.log(ch.has('D'));

let s3 = "200.78";
strFLO=parseFloat(s3)
let s ="100";
strInt=parseInt(s);
console.log(s,s3);
console.log(typeof(strFLO),typeof(strInt))




// console.log(acc);
// console.log(acc1)
// console.log(acc2)
// var acc = 10;
// let acc1 = 20;
// const acc2 = 30;

// greetings();
// function greetings(){
//   console.log("hi");
  
// }
// funct()
// let funct = ()=>{
//   return
// }

const fruitss = [
  {name:"apples", quantity:300},
  {name:"bananas", quantity:500},
  {name:"oranges", quantity:200},
  {name:"kiwi", quantity:150}
];

function myCallback({ quantity }) {
  return quantity > 200 ? "ok" : "low";
}

const res1 = Map.groupBy(fruitss, myCallback);
console.log(res)

let text2 ="These fruits are Ok:";
for (let x of res1.get("ok")) {
  text2 += x.name + " " + x.quantity 
}
text2 += "These fruits are low: ";
for (let x of res1.get("low")) {
  text2 += x.name + " " + x.quantity 
}
console.log(text2)
// event loop  
console.log("1. Sync Start");

setTimeout(() => {
  console.log("2. setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (Microtask)");
});

console.log("4. Sync End");  
//JS Math  
console.log(Math.E,Math.PI,Math.SQRT2 ,Math.SQRT1_2, Math.LN2,Math.LN10 ,Math.LOG2E,Math.LOG10E )  
console.log(Math.round(3.3),Math.ceil(7),Math.floor(7.8),Math.trunc(8.9),Math.pow(8,2),Math.min(100,-45,89,20,11),Math.max(200,89,23,11,90),Math.sign(-8),Math.sqrt(67),Math.random(),Math.abs(9.0),Math.sin(90*Math.PI/180),Math.cos(90*Math.PI/180),Math.log2(8),Math.log10(100))  
// interpreter has fast startup time and slow execution time

//JS Dates
const date = new Date("2026-12-16")
console.log(date)
let msec = Date.parse("December 16, 2026");
console.log(msec)
const dates = new Date(msec);
console.log(dates)
console.log(date.getFullYear(),date.getMonth(),date.getDay(),date.getDate(),date.getHours(),date.getMinutes(),date.getMilliseconds(),date.getTime())
//toLocaleDateString()  ,toJSON(),toLocaleString(),toLocaleTimeString(),getTimezoneOffset()->get the time diff bet utc and local time in min
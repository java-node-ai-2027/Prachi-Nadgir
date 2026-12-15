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
      resolve("success");
      reject("error")
    }, 2000);
  });
}
getData(123)
123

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
p1.then((res)=>{
  console.log("Some Data1",res)
  console.log("Fetching data2...")
  let p2 = asynFun2();
  p2.then(()=>{
    console.log("Some Data2")
  })
//   p2.catch(err)
})
//promsise.race,promise.all
//Async and Await
//Async always returns a promise
async function hello() {
    async function bye(){
        // console.log("Bye")
        setTimeout(()=>{
            console.log("Bye")
        },5000)
    }
    bye();
    setTimeout(()=>{
            console.log("Hello")
        },5000)
 
  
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
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, "foo");
});

Promise.all([promise1, promise2, promise3]).then((values) => {
  console.log(values);
});
const pro1 = Promise.resolve(3);
const p2 = new Promise((resolve, reject) =>
  setTimeout(reject, 100, "foo"),
);
const promises = [pro1, p2];

Promise.allSettled(promises).then((results) =>
  results.forEach((result) => console.log(result.status)),
);
const promise11 = Promise.reject(new Error("error"));
const promise21 = new Promise((resolve) => setTimeout(resolve, 100, "quick"));
const promise31 = new Promise((resolve) => setTimeout(resolve, 500, "slow"));

const promises1 = [promise11, promise21, promise31];

Promise.any(promises1).then((value) => console.log(value));
const promise01 = new Promise((resolve, reject) => {
  setTimeout(resolve, 500, "one");
});

const promise02 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, "two");
});

Promise.race([promise01, promise02]).then((value) => {
  console.log(value);});


  const obj = { prop1: 'x', prop2: 'y', prop3: 'z' };
  console.log(obj)
  const { prop1: x, prop2: y, prop3: z } = obj;
  const obj1 = { a: 1, b: { c: 2 } };
const {
  a,
  b: { c: d },
} = obj1;
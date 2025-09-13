// -------------------SYNC in JavaScript -------------------------------------
// 1. Synchronous:- it means the code runs in the particular sequence of instruction given
// in the program. Each instruction wait for the previous instruction to complete its execution.

// 2. Asynchronous:- Due to Synchronous programming ,sometimes important instruction get blocked
// due to some previous instruction, which causes a delay in the UI.
// Asynchronous code execution allows to execute next instruction immediately and doesn't
// block the flow.

// -----setTimeOut(time)----------
// let hellow=()=>{
//     console.log("Hellow!");
// }
// setTimeout(hellow,4000); // prints hellow in the console after 4 sec!

// -----Or, we can do it by this method!------
// setTimeout(()=>{
//     console.log("Hi")},4000
// );
// --------
// Example of Asynchronous!
// console.log("one");
// console.log("Two");

// setTimeout(()=>{
//     console.log("Hello!")
// },4000);
// console.log("Three");

// console.log("four");

// As in above we initially khow that the Hellow will take time to print in the console,so
// we added setTimeOut fxn so, that the remaining will print first then after it will print later
// at the given time!
// -----------
// -----------------------------callBack()------------------------------
// -----------------------Examples of callBack fxn----------------------------------------
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b)
// }
// calculator(1,2,sum);

// ----------Or directly passing fxn in it.-------

// function calculator(a,b,sumCallback){
//     sumCallback(a,b)
// }

// calculator(2,3,(a,b)=>{  
//     console.log(a+b);
// })

// -------------
// let hellow=()=>{
//     console.log("Hellow!");
// }
// setTimeout(hellow,4000); // prints hellow in the console after 4 sec!
// -----------------------------------------------------------------------------
// --------------callback Hell example--------------------
// function getData(data,nextdata){
//     setTimeout(()=>{
//         console.log("data is: ",data);
//         if(nextdata){
//             nextdata();
//         }
//     },3000);  
// }

// getData(1,()=>{
//     console.log("Fetching data 2....");
//     getData(2,()=>{
//     console.log("fetching data 3.....");
//         getData(3)
//     });
// });







// Callback hell-------------------
// function getData(data,nextdata){
//     setTimeout(()=>{
//         console.log("data is ",data);
//         if(nextdata){
//             nextdata();
//         }
//     },3000)
// }

// getData(1,()=>{
//     console.log("fetching nextdata... ");
//     getData(2,()=>{
//         console.log("fetching nextdata... ");
//         getData(3);
//     })
// })


// Using promises -------------------------
// function getData(data){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data is ",data);
//             resolve();
//         },3000);
//     });
// }

// getData(1)
// .then(()=>{
//     console.log("getting data...");
//     return getData(2);
// })
// .then(()=>{
//     console.log("getting data...");
//     return getData(3);
// })

// using asyc await---------------------

// function getData(data){
//     return Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data is ",data);
//             resolve();
//         },3000)
//     })
// }

// async function fetchAlldata(){
// await getData(1);
// console.log("fetching data...");
// await getData(2);
// console.log("fetching data...");
// await getData(3);
// }

// fetchAlldata()













// callback Hell:- Nested callbacks stacked below one another forming a pyramid structure.
// also called Pyramid of Doom!

// This type of Programming become difficult to understand & manage.
// --------------------------------------------------------------------------------
// ----------------------------Promises-------------------------------------------

// promise having three states:- fullfield,Pending,rejected.
// it's having two handlers in the Promise that is resolve and rejected. 
// Promise Object can be:-
// Pending:- the result is undefined
// Resolved:- the result is a value (Fullfield)
// Rejected:- the result is an error.  


// let promise = new Promise((resolve,rejected)=>{
//     console.log("I am promise"); // shows pending state.
//     resolve("SuCCess!"); // shows fullfield state
//     rejected("Error bro!"); // shows error state.
// })
// ---------
// Example:-


// function getData(data,nextdata){
// return new Promise((resolved, reject) => {
    
//     setTimeout(()=>{
//         console.log("data is: ",data); 
//         resolved("Success!");
//         if(nextdata){
//             nextdata();
//         }
//     },5000);
// })
// }

// using callback

// getData(1,()=>{
//     console.log("Fetching data 2....");
//     getData(2,()=>{
//     console.log("fetching data 3.....")
//         getData(3)
//     });
// });

// ---------------------------------------------------
// Promise.then(res) // use after result got fullfield!
// Promise.catch(err) // use when there is an error!

// function getInfo(info){
// return new Promise((resolve,reject)=>{
//     console.log(info);
//     resolve("Success!");
//     reject("Network error");
// })
// }

// let promise = getInfo("hey, hii");  // when program gets fullfield.
// promise.then((res)=>{
//     console.log("done",res); // res will print the argument of resolve.
// })

// promise.catch((err)=>{                  // when program having error.
//     console.log("Error Occured!",err);   // err will print the argument of reject.
// })
//---------------------------------------------------------------------------------
// ----------------promise Chaining----------------------------------------------
// function getInfo1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("Success!");
//             console.log("DATA1");
//         },3000);
//     })
// }

// function getInfo2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("Success!");
//             console.log("DATA2");
//         },3000);
//     })
// }

// getInfo1().then((res)=>{
//     console.log(res);
//     console.log("Fetching data2....");
//     getInfo2().then((res)=>{});
// })
// -----------------------------------------------
// ----Now, instead of the use of callbacks we can use promise chaing here!-------
// function getData(data){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data is: ",data)
//             resolve("Succes!");
//         },3000);
//     })
// }

// getData(1).then((res)=>{
// console.log(res);
// console.log("fetching Data2....");
// getData(2).then(()=>{
//     console.log(res);
// });
// })

// ---or-----
// this is an example of actual promise chainging!

// function getData(data){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data is: ",data)
//             resolve("Succes!");
//         },3000);
//     })
// }

// console.log("getting data1.....");
// getData(1)
// .then((res)=>{ // res means 'Success'.
//     console.log("getting data2.....");
//     return getData(2);
// })
// .then((res)=>{
//     console.log("getting data3.....");
//     return getData(3);
// })
// .then((res)=>{
//     console.log(res);
// })
// --------------------------------------
// async await >> promise chain >> callbach hell
// ---------------------------Async Await-------------------------------------------------

//--Async Await---
// async function myfun(){
// }

// Async function always return a promise.
// Await pauses the execution of its surrounding asyn function until the promise is settled!

// ---Example--
// function getData(data){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data is : ",data);
//             resolve("Success!");
//         },2000)
//     })
// }

// let a = async function myfun(){
//     console.log("Fetching data1....");
//     await getData(1);
//     console.log("Fetching data2....");
//     await getData(2);
//     console.log("Fetching data3....");
//     await getData(3);
//     console.log("Fetching data4....");
//     await getData(4);
//     console.log("Fetching data5....");
//     await getData(5);

//     console.log("Success!");
// }

// a()
// ------------------------
// As, Above you can see that you have to invoke the async function at last, so to avoid
// this we have IIFE (Immediately Invoked Function Expression).
//--
// (fubction(){

// })()
//--
// (()=>{

// })()
// --
// (async()=>{

// })()
// --

// -----Example-----------
// function getData(data){
//         return new Promise((resolve,reject)=>{
//             setTimeout(()=>{
//                 console.log("data is : ",data);
//                 resolve("Success!");
//             },2000)
//         })
//     }
    
//     (async ()=>{
//         console.log("Fetching data1....");
//         await getData(1);
//         console.log("Fetching data2....");
//         await getData(2);
//         console.log("Fetching data3....");
//         await getData(3);
//         console.log("Fetching data4....");
//         await getData(4);
//         console.log("Fetching data5....");
//         await getData(5);
    
//         console.log("Success!");
//     })()
    
// Note:- It is use for the execution at once!, we can't reuse it!.
    

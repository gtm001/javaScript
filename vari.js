//VAR,LET,Const

// The category of difference :-

// ----1.Scope
// VAR
// if(true){
//     var score = 90;
// }
// console.log(score);

// LET
// if(true){
//     let score = 90;
// console.log(score);
// }

//Const
// if(true){
//     const score = 90;
//     console.log(score);
// }

// ----------2.Initialization
// var score;
// console.log(score);  // not show error!

// let score;
// console.log(score);  // not show error!

// const score ; // it'll show error!, requires value during initialization!
// console.log(score);

// ----------3.Re-assignment
// var score = 100;
// score = 89;
// console.log(score) // it'll work.

// let score = 100;
// score = 89;
// console.log(score) // it'll work.

// var const = 100;
// score = 89;
// console.log(score) // it'll not work.

// -----------4.Re-declaration
// var score = 100;
// var score = 19;
// console.log(score); // it'll work!

// let score = 100;
// let score = 19;
// console.log(score); // it'll not work!

// var const = 100;
// var const = 19;
// console.log(score); // it'll not work!

// ------------5.Hoisting


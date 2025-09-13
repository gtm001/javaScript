// String
// let str = "gautam";
// console.log(str);
// console.log(str.length);
// console.log(str[2]);
// ---------------------------------------------

// Template-Literals(Special type of string)
// let student = {
//     name:"gautam kumar ",
//     id:123,
//     sec:'A'
// }

// console.log("My name is ",student.name,", id is ",student.id," and sec is ",student.sec);

// console.log(`My name is ${student.name}, my id is ${student.id} and my sec is ${student.sec}`);
// by using string literals.

// length of scape character(\n, \t) is always count as 1.
// --------------------------------------------------------------------------------

// String-Methods-----
// let str = "gautam kumar"
// let a = str.toUpperCase();
// let b = str.toLowerCase();
// let c = str.trim(); // remove white-spaces from the begaining and from the end!
// let d = str.slice(0,4) // take only the string upto the given index (it doesn't include the last index)
// let e = str.concat(" sir");
// let i = str+123;
// let f = str.replace("gautam","gtm");
// let g = str.charAt(3);
// let g = str[3];

// // console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(i); //gautam kumar123
// console.log(f);
// console.log(g);

// In string we can't update the value directly for this we always have to create a String and then we have to use replace method!.

//------- for taking input using prompt.
// npm install prompt-sync
// then add this in code-, const prompt = require("prompt-sync")

// Question:-
// const prompt = require("prompt-sync")();
// let name = prompt("Enter full_name with no-space: ");
// let n = name.length;
// let p = "@".concat(name) + name.length;
// console.log("Suggested name is:-", p);

// let text = "a.b.cd";
// console.log(text.split("."));




// -------- taking input in nodejs -----------------
// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// rl.question("Enter full_name with no-space: ", function(name) {
//   let suggestedName = `@${name}${name.length}`;
//   console.log("Suggested name is:", suggestedName);
//   rl.close();
// });


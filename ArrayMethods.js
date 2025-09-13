// ------------------------Array Methods---------------------------------------

// ------------------------for-each method in Arrays.----------------------------
// arr.forEach(callBackFunction)
// arr.forEach(callBackFunction) :- it's a function to execute each element in the Array!
// ----------------------------------------------------------------------
// // M-1
// let arr = [10,20,30,40,50];
// arr.forEach(function printVal(val){  //'val' at each index.
//     console.log(val);
// })
// --------------------------------------------------------------------
// let arr = [10,20,30,40,50];
// M-2
// arr.forEach(val=>{
//     console.log(val);
// })
// --------------------------------------------------------------------
// we also having three parameters for FOr-each i.e;
// val- to print value.
// index - to print index.
// arr - to print array.

// let arr = [10,20,30,40,50];
// arr.forEach((val,index,arr)=>{
//     console.log(val,index,arr);
// })
// -----------------------------------------------------------------------

// Higher-Order function/Methods:-Function which takes other Function as
//  parametere or return value or callbackfunction.

// --------------------------------------------------------------------
// example of for-each!

// for the given values of array print the sq of each values!
// let arr =[2,5,6,9];
// arr.forEach(val => {
//     console.log(val*val);
// });
// ----------OR-------------------
// let sqnum = (num)=>{
//     console.log(num*num);
// }
// let arr =[2,5,6,9];
// arr.forEach(sqnum); //passing callback in forEach.
// ----------------------------------------------------------------------------

// -----------------Array Map-Method----------------------------------
// Map-method is usally used to create a new Array or Copy of an Array.
// arr.map(callbackFnx(value,index,array))

//to print each value of the array
// let num = [10,20,40,50];
// num.map(val=>{
// console.log(val);
// })


// by using return we can create a new array!
// let num = [10,20,40,50];
// let a = num.map(val=>{
//     return val;
// });

// console.log(a);

// -------------------Filter Array----------------------------
// it filter the array according to the given condition and from new one!
// let arr = [10,20,30,40,50];
// let even = arr.filter(val=>{
// return val%2==0;
// })
// console.log(even);
// ----------------------------------------------------------------

// -----------------------Reduce Method-----------------------------
// Do some operation and reduce the value to a single result.

//to find sum:-
// let arr = [10,20,30,40,50];
// let a = arr.reduce((res,current)=>{
//     return res+current;
// });
// console.log(a);

//to find largest val:-
// let arr = [10,40,30,25];
// let a = arr.reduce((prev,curr)=>{
//     return prev>curr? prev: curr;
// })
// console.log(a);


// -----------------------------Some Examples:- --------------------------------
// Filter out the marks oof student that scored 90+.

// let marks = [84,87,90,93,81];
// let m = marks.filter((val)=>{
//     return val>=90;
// })

// console.log(m);
// ------------------------

// Take array as input from the user and cal sum of all num in array using reduce method
// and also find it's product using reduce method.

let n = prompt("Enter num: ");
let arr=[];
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}
console.log(arr);

let sum = arr.reduce((rel,cur)=>{
    return rel+cur
})
console.log("sum is : ",sum);

let mul = arr.reduce((rel,cur)=>{
    return rel*cur
})
console.log("factorial is : ",mul);
        
    





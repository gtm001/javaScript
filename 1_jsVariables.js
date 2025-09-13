// Javascript variable are case-sensitive.

// var a = 3
// var b = 5
// var c = "gautam"
// console.log(a+b+2)
// console.log(typeof(a), typeof(b), typeof(c))

// const x = 5
// x = x + 2 this is not allowed as 'X' is decleared as Constant.//NOT ALLOWED

// a = a + 1      //Allowed coz, Var is Globally decclared.
// console.log(a)

// let y = 5;
// {
    // let y = 6
    // console.log(y) // 6
// }
// console.log(y)  // 5

// Always prefer the use of let variable becoz, it's Block declared.
// let and const are block scoped!
// var y = 8
// {
//     var y = 6
//     console.log(y) // 6
// }
// console.log(y) //6


// Var is globally scoped while let & const are block scoped.
// Var can be updated and re-declared within its scope.
// Let can be updated but not redeclared.
// Const can never be updated neither redeclared!


//----- Primitive datatype & Object----------
// there are 7 primitive data-type are :-
// Null, Number, String, Boolean, Bigint, Symbol,Undefined.

// let a = 35
// let b = "gautam"
// let c = true
// const d = 23.4
// let e = undefined
// let f = null
// let g = BigInt(23);
// let i = Symbol("Hellow!")

// console.log(a, b, c, d, e, f)
// console.log(typeof(a), typeof(b), typeof(c), typeof(d), typeof(e), typeof(f), typeof(g), typeof(i));


//-----------Object----------.
// const obj = {
//     name:"gautam",
//     id: 256,
//     is_Handsome: true
// }

// console.log(obj["name"])
// console.log(obj.name)

// obj["id"]+=1; // updated value of id;
// obj.id+=1;

// we can't update the 'const' but we can update 'const obj' .
// console.log(obj)

// ----adding extar obj----
// obj.salary = 10000000; 
// obj.surname = "kumar";
// console.log(obj) // updated

// ---------Object example-------------
// const bike = {
//     brand : "Apache",
//     Speed : 120,
//     cost : 100000,
// }
// console.log(bike);
// console.log(bike.brand);
// console.log(bike["Speed"]);







//--- Prototypes in JS--
// A js object is an Entity having state and behaviour (properties and method);
// js object has a special property called Prototype.(by Default)
// we can use Prototype using __proto__

// Note:- If Object and Prototype having same method, Object's method will be used!.

// Example of Obj:-
// const Student = {
//     fullName: "gautam kumar",
//     marks: 96.7,
//     printMarks: function(){
//         console.log("marks: ",this.marks);
//     }
// };

// Example of Prototype:-
// const Employee = {
//     Tax(){
//         console.log("Tax is 10%");
//     }
// }
// const gtm ={
//     salary:10000000,
// }
// gtm.__proto__=Employee; // this is how we can use the function of object Employee to object gtm.

// Note:- If Object and Prototype having same method, Object's method will be used!.


// ------------Now, Let's Begin with the Classes in JS-------------------
// Class is a Program-code Template for creating Object.
// Those Obj will have some variables(state) and Functions(behaviour) inside it!

// class Car{
//     start(){
//         console.log("Car starts");
//     }
//     stop(){
//         console.log("Car stops!");
//     }
//     setBrand(brand){
//         this.brand = brand;
//     }
// }

// let bmw = new Car();
// bmw.start();
// bmw.stop();
// bmw.setBrand("bmw"); 
// -------------------------------------------------------------

// Constructor in js!
// constructor() method is:-
// - Automatically invoked by new.
// - Initialises Objects.

// class Car{
//     constructor(brand,milege){
//         this.brand = brand;
//         this.milege = milege;
//     }
//     start(){
//         console.log("Car starts");
//     }
//     stop(){
//         console.log("Car stops!");
//     }
// }

// let bmw = new Car("bmw",80);
// console.log(bmw);

//------------Inheritance in JS------------------------

// class Person{
//     eat(){
//         console.log("Eating");
//     }
//     sleep(){
//         console.log("Sleeping");
//     }
// }
// class Engineer extends Person{
//     work(){
//         console.log("Engineer's work!");
//     }
// }
// let gtm = new Engineer();
// gtm.eat();

//-----------------Super-Keyword------------------------

// The Super keyWord is use to call the constructor of its Parent Class to Access Parent's 
// properties and methods.

// class Person{
//     constructor(name){
//         this.name = name;
//         // console.log(name);
//     }
//     eat(){
//         console.log("Eating");
//     }
//     sleep(){
//         console.log("Sleeping");
//     }
// }
// class Engineer extends Person{
//     // Must call super constructor in derived class before
//     //  accessing 'this' or returning from derived constructor

//     constructor(branch){
//         super(); // to invoke parent class Constructor.
//         this.branch = branch;
//         console.log(branch);
//     }
//     constructor(name){
//         super(name);   // to call same type of constructor as parent
//     }


//     work(){
//         super.eat(); // to calling create same type of function as parent's.
//         console.log("Engineer's work!");
//     }
// }
// let gtm = new Engineer("cs");
// ---------------------------------------------------------------

// Q. Create Class with attribute name and email and a method viewData.

// class Student{
//     constructor(name,email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData(){
//         console.log("Name: ",this.name);
//         console.log("email: ",this.email);
//     }
// }
// let s = new Student("gtm","abc@gmail.com");
// s.viewData();

// Q. Now, create extends a class Admin and give access to edit data.

// let DATA = "Hidden info";
// class Student{
//     constructor(name,email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData(){
//         console.log("Name: ",this.name);
//         console.log("email: ",this.email);
//     }
// }

// class Admin extends Student{
//     constructor(name,email){
//         super(name,email);
//     }
//     editData(){ 
//         DATA = "new Info";
//     }
// }
// let s = new Student("gtm","abc@gmail.com");
// s.viewData();


// let admin1 = new Admin("ram","xyz@gmail.com");
// admin1.editData();

// ------------------Try-Catch(Error Handling)------------------------------------------
// let a = 5;
// let b = 3;

// console.log(a+b);
// console.log(a-b);

// try{
//     console.log(a+c);
// }                            // it'll print error statement if there is an Error!
// catch(err){
//     console.log(err);
// }
// console.log(a*b);

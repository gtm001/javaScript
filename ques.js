// -------Appending-------------

// let h3 = document.querySelector("h3");
// h3.append(" from some site");

//Or,

// let h3 = document.querySelector("h3");
// h3.innerText = h3.innerText+" from some site ";
// ---------------------------------------------------------------

//--------Appending unique in each divs---------

// let divs = document.querySelectorAll(".box");
// divs[0].innerText = divs[0].innerText +" new 1 ";
// divs[1].innerText = "new 2";
// divs[2].innerText = "new 3";

// Or

// let divs = document.querySelectorAll(".box");
// let i =1;
// for(m of divs){
//     m.innerText = "new "+i;
//     i++;
// }

// --------------adding a button to the begaining of the body--------------
// let newbtn = document.createElement("button");
// newbtn.innerText="click here";
// newbtn.style.backgroundColor="red";
// newbtn.style.color="white";

// let b = document.querySelector("body");
// b.prepend(newbtn);

// -------created a new class and now give the styling of the newclass to the initial calss----------
// let c = document.querySelector(".box");
// c.setAttribute("class","boxx"); // colour of 1st box will set to orange.

// from here, by providing the styling of new class to the older class we can observe that
// the new class's overlapping will completely overlap the older class's styling,(will show only one class).
// so, to overcome this will do it by using 'classList method.'

// --------doing above using classList methods-------------
// it's having two method:-
//1. classList.add(x)
//2. classList.remove(x)

// let c = document.querySelector("div");
// c.classList.add("boxx");
//now if you check it you will get the two classes under the Elements but 
// in case of above you can only get one class.

// -----------Event Question-------------------------------------------------
//Q. Create a Toggle Button that changes a Screen to Dark mode when clicked and again
// changes it to light mode when clicked!

// let btn = document.querySelector("button");
// let mode = "light";

// btn.addEventListener("click",()=>{
//     if(mode==="light"){
//         mode="dark";
//     document.querySelector("body").style.backgroundColor="black";
//     document.querySelector("h3").style.color="white";
// }

//     else{
//         mode="light";
//         document.querySelector("body").style.backgroundColor="white";
//         document.querySelector("h3").style.color="black";
//     }
// });

// let b = document.querySelector("body");
// let btn = document.querySelector("button");
// let mode = "light";
// btn.addEventListener("click",()=>{ 
// if(mode==="light"){
//     mode = "dark";
// //     document.querySelector("body").style.backgroundColor="black";
//     b.classList.add("dark");
//     b.classList.remove("light");
// //     document.querySelector("h3").style.color="white";
// }
// else{
//     mode = "light";
//     b.classList.add("light");
//     b.classList.add("dark");
// //     document.querySelector("body").style.backgroundColor="white";
// //     document.querySelector("h3").style.color="black";

// }
// });



//--------Doing above Event-ques by using classList and Css class-file------------------
// let b = document.querySelector("body");
// let btn = document.querySelector("button");
// let mode = "dark";

// btn.addEventListener("click",()=>{
//     if(mode==="dark"){
//         mode="light";
//         b.classList.add("light");
//         b.classList.remove("dark");
//     }
//     else{
//         mode="dark";
//         b.classList.add("dark");
//         b.classList.remove("light");

//     }
// })

// ------or even better -----------
let b = document.querySelector("body");
let btn = document.querySelector("button");
btn.addEventListener("click", () => {
  b.classList.toggle("light"); // it present then remove if not then add!
  b.classList.toggle("dark");
});






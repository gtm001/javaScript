// The change in the state of an object is know as an event.
// Events are fired to notify code of "interesting changes" that may affect code execution.

// keyboard events and mouse events are generally use!

// priority is always given to the jscode written in jsfile instead of inlinejs code.

// NOTE:- if we create the dublicate of node.event then only the updated node.event will be printed.
// So, If you want to Work on the Same Event then you Should go with Event Handlers Or Event Listeners!

//EX:-
//node.event=()=>{
    // code
// }
// let btn = document.querySelector("button");
// btn.onclick=()=>{
// console.log("button clicked");
// alert("hi");
// };

// ----------------Event Flow: Bubbling & Capturing-------------------------
// Events in DOM follow 3 phases: Capturing → Target → Bubbling.

// Bubbling (default): event goes from target → parent → document.
// Capturing: event goes from document → parent → target.

// Example HTML:-
// <div id="parent">
//   Parent
//   <button id="child">Click Me</button>
// </div>

// Bubbling Example:-
// document.getElementById("parent").addEventListener("click", ()=>{
//   console.log("Parent clicked");
// });

// document.getElementById("child").addEventListener("click", ()=>{
//   console.log("Child clicked");
// });

// Output when clicking child:
// Child clicked
// Parent clicked

// Capturing Example:-
// document.getElementById("parent").addEventListener("click", ()=>{
//   console.log("Parent clicked (capturing)");
// }, true);

// document.getElementById("child").addEventListener("click", ()=>{
//   console.log("Child clicked");
// });

// Output when clicking child:
// Parent clicked (capturing)
// Child clicked

// Stopping Propagation Example:-
// document.getElementById("child").addEventListener("click", (e)=>{
//   console.log("Child clicked only");
//   e.stopPropagation(); // stops bubbling or capturing further
// });


// “By default, JavaScript uses event bubbling, where events
//  propagate from the target element up to ancestors. 
//  If we pass {capture: true} or true as the third parameter in addEventListener,
//  we switch to event capturing, where events are handled top-down. 
//  We can also stop propagation using e.stopPropagation().”

//-----------EVENT OBJECT----------------------------
// it is a special Object that has a detail about the Event.
// All event handelers have the access to the Event Object's properties and Methods.

// node.event=(e)=>{
    //code
// }

// EX:-
// let btn = document.querySelector("button");
// btn.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
// }

// ---------------Event Listeners/Event Handlers---------------------------
// node.addEventListener(event,callback) -- to add Event.
// node.removeEventListener(event,callback) -- to remove an Event.

//Note:- The callback reference should be same to remove!

//EX:-
// let btn = document.querySelector("button");
// btn.addEventListener("click",()=>{
//     console.log("this is EH1");
// })

// let E3 = ()=>{
//     console.log("This is EH2");
// }

// btn.addEventListener("click",E3);

// btn.addEventListener("click",()=>{
//     console.log("this is EH3");
// })

// now let,s remove EH2, for that, store it in a variable and then put that variable to remove!

// btn.removeEventListener("click",rm); // EH3 removed!
// --------------------------------------------------------------------

//Q. Create a Toggle Button that changes a Screen to Dark mode when clicked and again
// changes it to light mode when clicked!




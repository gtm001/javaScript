// console.log("Hi dear!");
// alert("welcome!");

// In JS we can do dynamic changes but not in case of HTML.
// document.body.childNodes[1].innerText="Abcd";

// We should always put script tag inside the body Tag otherwise it'll show document as null.


// -----------DOM Manipulation(Accessing elements or classes)----------------------------

// Selecting with id
// document.getElementById("myid");

// Ex:-
// let a = document.getElementById("header");
// console.dir(a);
// Gives 'null' when correct id isn't provided!

// Selecting with class
// let c = document.getElementsByClassName("myclass");
// console.dir(c);
// Gives empty Html collection when correct class name is not provided!

// Selecting with tag
// documnet.getElementByTagName("p");
// Ex:-
// let e = document.getElementsByTagName("p");
// console.dir(e);

// ------querySelector--------
// let firel = document.querySelector("p"); //provides the first node only! 
// console.dir(firel);

// let Allel = document.querySelectorAll("p"); //provide the all nodes!
// console.dir(Allel);
// Allel[1].style.backgroundColor="red";

// let fircl = document.querySelector(".myclass"); //provides+ the first node only! 
// console.dir(fircl);
// console.log(fircl.tagName); // return tag name i.e 'p'.

// let Allcl = document.querySelectorAll(".myclass"); //provide the all nodes!
// console.dir(Allcl);

// let idall = document.querySelectorAll("#myid");
// console.dir(idall);


// --------------DOM tree------------------------
// 1. text node 
// 2. comment
// 3. elements (imp)

// -----Navigation----------
// it is use to access Level-Wise Element.

// ---firstChild---
// The read-only firstChild property of the Node interface 
// returns the node's first child in the tree, or null if the node has no children.

// Example
// Return the HTML content of the first child node of an <ul> element:
// document.getElementById("myList").firstChild.innerHTML;

// Get the text of the first child node of a <select> element:
// let text = document.getElementById("mySelect").firstChild.text;

// ---lastChild---
// The read-only lastChild property of the Node interface returns 
// the last child of the node, or null if there are no child nodes.
// ex:-
// const tr = document.getElementById("row1");
// const corner_td = tr.lastChild;

// // ---children---
// The read-only children property returns a live HTMLCollection 
// which contains all of the child elements of the element upon which it was called.

// Element.children includes only element nodes.
//  To get all child nodes, including non-element nodes like text and comment nodes,
//   use Node.childNodes.

// Ex:-
// let div = document.querySelector("div");
// let ab = a.children;
// console.dir(div);

// ----PROPERTIES-------------
//--tagName----
// let a = document.querySelector("div");
// let ab = a.tagName;
// console.log(ab); // output is DIV.

// --innerText---
// let a = document.querySelector("div");
// let ab = a.innerText;
// console.log(ab); // gives all the Text content for element and all its children inside DIV.

// --innerHtml---
// let a = document.querySelector("div");
// let ab = a.innerHTML;
// console.log(ab); // gives all the HTML code inside DIV.

//--textContent---
// let a = document.querySelector("div");
// let ab = a.textContent;
// console.log(ab); // given all the textual content even for the hidden cases.
// -------------------------------------------------------

// ---------DOM Manipulation-----------------------------
// 1.Attributes
// .getAttribute(attr) // to get attribute value
// .setAttribute(attr,value) // to set the attribute value.

//get
// let button = document.querySelector("button");
// console.log(button);

// let id = button.getAttribute("id");
// console.log(id); // return 'myid'

// let p = document.querySelector("p");
// console.log(p);
// let mc = p.getAttribute("class");
// console.log(mc); // return 'myclass'

//set
// let p = document.querySelector("p");
// let yc = p.setAttribute("class","newclass");
// let nc = p.getAttribute("class");
// console.log(nc); // now it'll print 'new class' in console.
 
//node.style
// let b = document.querySelector("body");
// b.style.backgroundColor="green"; // will change color to green.

// b.style.visibility="hidden"; // it'll hide the content of the body.

// ---Insert Elements-----
// node.append(x) // adds at the end of node (inside)
// node.prepend(x) // adds at the start of node (inside)
// node.before(x) // adds before the node (outside)
// node.after(x) // adds after the node (outside)

// For inserting element, First you have to create the element!
// let h2 = document.createElement("h2");
// h2.innerText="Are you ready?";
// h2.style.backgroundColor="orange"; // change backgrd color to orange!
// h2.style.color="white"; // change text-color to white!

// let b = document.querySelector("h1");
// b.append(h2); // addded at the end of node.(inside)
// b.prepend(h2); // addded at the start of node.(inside)
// b.before(h2); //adds before the node (outside)
// b.after(h2); // adds after the node (outside)

// ---delete element---
// node.remove();

// let c = document.querySelector(".myclass");
// let c = document.querySelector(".myclass").remove();
//or,
// c.remove(); // it'll remove node c.

 














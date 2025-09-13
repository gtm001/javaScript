// ------------------Fetch Api--------------------------------------
// The fetch Api provides an interface for fetching(requesting/receiving) resources. 
// It uses request and response objects.
// The fetch() method is use to fetch a resource(data).

// let promise = fetch(url,[Option])
// if we don't give any option to the fetch method then it'll create a particular 
// type of request called GET Request (it is use to just get data from anywhere! ).

// const URL = "https://api.thecatapi.com/v1/images/0XYvRd7oD";
// let promise = fetch(URL); // fetch returns promise
// console.log(promise);

// ------above using asynchronous-----
// const URL = "https://catfact.ninja/fact";
// const factpara = document.querySelector("#fact");
// const getfacts = async ()=>{
//     console.log("getting data...");
//     let response = await fetch(URL); // returns promise
//     console.log(response); //JSON object
//     let data = await response.json(); // returns promise, returns second promise, readable data
//     // console.log(data.fact)// return data.
//     factpara.innerText=data.fact;
//     // factpara.innerTex=data;
// }
// const getbtn = document.querySelector("#btn");
// getbtn.addEventListener("click",getfacts);

// ------- using promise---------------
// const factpara = document.querySelector("#fact");
// const URL = "https://catfact.ninja/fact";
// function getfacts(){
//     fetch(URL).then((response)=>{
//         return response.json();
//     }).then((data)=>{
//         console.log(data);
//         factpara.innerTex=data;  
//     })
// }

// --------Underrstanding terms-----------------------------
// AJAX - is Asynchronous JS and XML (used primarliy)
// JSON - is a javascript Object Notation. (used recently, but still it's called as AJAX).
// json() method: asynchronous method,returns a second promise that resolves with result of parsing the
// response body text as JSON. (input is JSON output is Js object)., modifies data in readable form!

// ---------------------------------------------------------
// HTTP request methods
// 1. GET - To retrive data.
// 2. POST - To send data.
// 3. DELETE - To delete data.
// 4. PATCH - Partial modification to a resource (eg. to rename name,).

// HTTP response Status code
// 200-299 (Successful responses)
// 400-499 (Client error responses)
// 500-599 (Server error responses)
// 100-199 (informational resourses)

// *HTTP response headers also contain details about the
// responses, such as content type, HTTP status code etc.
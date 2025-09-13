let b=document.querySelector("body");
let btn=document.createElement("button");
let msg = document.querySelector("#msg");
let user = document.querySelector("#user");
let comp = document.querySelector("#comp");
btn.innerText="change mode";

btn.style.display="block";
// btn.style.margin="auto";
b.appendChild(btn);
let mode = "light";

btn.addEventListener("click",()=>{
    if(mode==="light"){
        mode="dark";
        b.style.backgroundColor="black";
        btn.style.backgroundColor="white";
        msg.style.backgroundColor="white";

        user.style.color="white";
        comp.style.color="white";

        msg.style.color="black";
        btn.style.color="black";

    }
    else{
        mode="light";
        b.style.backgroundColor="white";
        btn.style.backgroundColor="black";
        btn.style.color="white";

        user.style.color="black";
        comp.style.color="black";

        msg.style.backgroundColor="black";
        msg.style.color="white";
    }
});
// --------------------------------------------------------------------------
// Bakend-Logic For the Game!
// let ch = document.querySelectorAll(".choice");





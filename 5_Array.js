// String is immutable but we can update the value of Array(it's mutable).

// example
// let marks =[85,97,44,37,76,90]
// let sum = 0;
// for(let i=0;i<marks.length;i++){
//     sum+=marks[i];
// }
// console.log("average marks is: ",sum/marks.length);

// OR by using for-of loop,
// let marks =[85,97,44,37,76,90]
// let sum = 0;
// for(let val of marks){
//     sum+=val;
// }
// console.log(`average marks is: ${sum/marks.length}`);
// ---------------------------------------------------------------------------------

// question:- 10% discount on given cost!
// let cost = [250,645,300,900,50];
// for(let i=0;i<cost.length;i++){
//     cost[i]-=cost[i]/10;
// console.log("new prices: ",cost[i]);
// }

// -----------------------------------------------------------------------------------
// Array Methods
let food = ["Samosa","spunch","chips","mixture"];
// let num = [10,20,30,40,50];
console.log(food);

// let a = food.push("kela"); // add element at the end of the array!
// console.log(food);

// let b = food.pop(); // removes last items from the array!
// console.log(food);

// console.log(food.toString()); // to convert into String.

// let c = food.concat(num); // to concatinate two string!
// console.log(c);

// let d = food.unshift("litchi"); //add element to the first of the array!
// console.log(food)

// let e = food.shift(); // removes the first value of the array.
// console.log(food);

// let f = food.slice(1,3); // to the slice the element from the array! (exclusive in nature)
// console.log(f);

// when you want to delete and add!
// food.splice(1 , 2, "Mango","AAM");  //it's inclusive at the last given digit.
// console.log(food);

// when you only want to add! 
// food.splice(1,0,"gobhi","matar"); // it'll only delete the value at index-1 and these two there!
// console.log(food);

// To delete only!
// food.splice(1,2);
// console.log(food);

// To replace only!
// food.splice(1,1,"lemon");
// console.log(food);
 
// food.splice();    //nothing happpens!
// console.log(food);

// food.splice(2); //it'll delete all the element placed at index 2 to the end of the index.
// console.log(food);
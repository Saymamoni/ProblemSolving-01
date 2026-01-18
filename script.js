//1. Create a variable called carName, assign the value Volvo to it.
let carName = "Volvo" ; 

//2. On one single line, declare three variables with the following names and values
const person = {firstName : "John",lastName : "Doe", age : 35};

//3. Use the correct assignment operator that will result in x being 50 (same as x = x * y).
let x = 10;
let y = 5;
x += x * y;
console.log(x)//the value of x = 50;

//4. Use comments to describe the correct data type of the following variables:

let length = 16; // data type (Number). 
let lastName = "Johnson"; // data type (String).

const z = {
  firstName: "John",  
  lastName: "Doe"
};    // data type object

//5. Execute the function named `myFunction`.
     
     function myFunction() {
     alert("Hello World!");
    }
    // call the function and see the output 
   console.log( myFunction());//see the output;;
//6. Create an object called person with name = John, age = 50, Then, access the object to alert("John is 50");;
const person1 ={
    name: "John",
    age: 50
}
alert(person1.name + " " + person1.age);

//7.The <button> element should do something when someone clicks on it. Try to fix it!
`<button onclick="alert('clicked me!')">click on</button>`;

//8.  Alert the number of items in an array, using the correct Array property: 

const cars = ["Volvo", "Jeep", "Mercedes"];
// Change the first item of Brand to "Ford".
//const Brand = ["Volvo", "Jeep", "Mercedes"]; 
const Brand = cars.splice(0,1, "Ford");
console.log(Brand);

//9. Math Related Problems
//a. Use the correct Math method to create a random number.
const a = Math.random();
//b. Use the correct Math method to return the largest number of 10 and 20.
const b = Math.max(10,20);
//c. Use the correct Math method to get the square root of 9.
const c = Math.sqrt(9)//answer : (3);

//10. comparison operator related problems!..
//a. Choose the correct comparison operator to alert true, when x is greater than y.
let x1 = 20;
let y1 = 10;
const z1 = alert(x1 > y1);
console.log(z1);

//b. Choose the correct conditional (ternary) operator to alert "Too young" if age is less than 18, otherwise alert "Old enough".
let age = 18;
const age1 = age < 18 ? "Old enough" : "Too Young";

  
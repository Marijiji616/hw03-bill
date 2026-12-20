//bill.js split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
//work out each share here
const share = (bill - leftover) / friends;

console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Leftover amount:", leftover);
console.log("Each friend should pay:", share);
console.log("Is the number of friends even?", friends%2 === 0);
console.log("Is the number of friends odd?", friends%2 !== 0);
console.log(leftover <= wallet && friends === 4);
console.log(leftover <= wallet && bill > 80);

const number = Number("ten");
console.log(Number("ten")); // NaN მნიშვნელობა რიცხვად ვერ გარდაიქმნება, 
// რადგან "ten" არის ტექსტი და გამოყენებულია ბრჭყალები.
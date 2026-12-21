// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill-leftover) / friends;

console.log(bill === 87);
console.log(share);
console.log(leftover);
console.log(friends % 2 === 0);
console.log(friends % 2 !== 0);
console.log(wallet >= bill && bill > 0);
console.log(Number("ten"));
// Number("Ten") აბრუნებს NaN-ს, რადგან სიტყვა "Ten" რიცხვად ვერ გარდაიქმნება.
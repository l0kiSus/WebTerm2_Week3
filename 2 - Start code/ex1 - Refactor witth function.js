// THE CONTEXT
// In the provided code, there's an array named shoppingCart representing a user's shopping cart with items containing 'name', 'price', and 'quantity' properties.
// The current code calculates the total price of items in the shopping cart without using functions.

// THE PROBLEM
// - This code works only for this specific shopping cart. But we want to be able to compute the total price for any shopping cart

// YOUR JOB
// Your task is to refactor the code by extracting the logic for calculating the total price into a reusable function.
// Write a function named calculateTotalPrice that takes the shoppingCart array as a parameter and returns the total price.
function calculateTotalPrice(...shoppingCart){
  let totalPrice = 0;
  for (let cart of shoppingCart){
    for (let item of cart) {
      totalPrice += item.price * item.quantity;
    }
  }
  
  return totalPrice;
}

// TO CHECK
// Check that your code still produce the same result
// Check that your code can work with myny shopping carts

let shoppingCart1 = [
  { name: "Apples", price: 2, quantity: 3 },
  { name: "Bananas", price: 0.5, quantity: 4 },
  { name: "Oranges", price: 4, quantity: 2 },
];

let shoppingCart2 = [
  { name: "Apples", price: 2.5, quantity: 5 },
  { name: "Bananas", price: 1.5, quantity: 1 },
  { name: "Oranges", price: 3, quantity: 6 },
];

// Calculate total price without using functions
// let totalPrice = 0;
// for (let item of shoppingCart) {
//   totalPrice += item.price * item.quantity;
// }
// console.log("Total price:", totalPrice);

let totalPrice1 = calculateTotalPrice(shoppingCart1);
console.log("Total price of shopping cart 1:", totalPrice1);

let totalPrice2 = calculateTotalPrice(shoppingCart2);
console.log("Total price of shopping cart 2:", totalPrice2);

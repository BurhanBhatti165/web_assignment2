const chunk = require('lodash/chunk');

// Test cases
console.log("Example 1:");
let arr1 = [1, 2, 3, 4, 5];
let size1 = 1;
console.log(`Input: arr = ${JSON.stringify(arr1)}, size = ${size1}`);
console.log(`Output: ${JSON.stringify(chunk(arr1, size1))}`);
console.log();

console.log("Example 2:");
let arr2 = [1, 9, 6, 3, 2];
let size2 = 3;
console.log(`Input: arr = ${JSON.stringify(arr2)}, size = ${size2}`);
console.log(`Output: ${JSON.stringify(chunk(arr2, size2))}`);
console.log();

console.log("Example 3:");
let arr3 = [8, 5, 3, 2, 6];
let size3 = 6;
console.log(`Input: arr = ${JSON.stringify(arr3)}, size = ${size3}`);
console.log(`Output: ${JSON.stringify(chunk(arr3, size3))}`);
console.log();

console.log("Example 4:");
let arr4 = [];
let size4 = 1;
console.log(`Input: arr = ${JSON.stringify(arr4)}, size = ${size4}`);
console.log(`Output: ${JSON.stringify(chunk(arr4, size4))}`);
console.log();

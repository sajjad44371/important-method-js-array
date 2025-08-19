// -------------------------------
// 1. slice() -> Array থেকে নির্দিষ্ট অংশ কেটে আনে (original array পরিবর্তন করে না)
let fruits = ["apple", "banana", "cherry", "date", "mango"];
let sliced = fruits.slice(1, 4); // index 1 থেকে 3 পর্যন্ত নেবে (banana, cherry, date)
console.log(sliced); // ["banana", "cherry", "date"]
console.log(fruits); // original অপরিবর্তিত থাকবে

// -------------------------------
// 2. splice() -> Array থেকে element remove/add করতে ব্যবহার হয় (original array পরিবর্তন করে)
let nums = [1, 2, 3, 4, 5];
nums.splice(2, 2, 99, 100); 
// index 2 থেকে 2 টা element remove হবে (3, 4)
// তারপর 99, 100 insert হবে
console.log(nums); // [1, 2, 99, 100, 5]

// -------------------------------
// 3. reverse() -> Array উল্টে দেয় (original array পরিবর্তন করে)
let letters = ["a", "b", "c", "d"];
letters.reverse();
console.log(letters); // ["d", "c", "b", "a"]

// -------------------------------
// 4. sort() -> Array কে sort করে (string হিসেবে compare করে, তাই সংখ্যা হলে সাবধান)
let numbers = [10, 2, 5, 20, 1];
numbers.sort();
console.log(numbers); // [1, 10, 2, 20, 5] (string হিসেবে sort হয়েছে)

// সংখ্যাকে ascending/descending এ ঠিকভাবে sort করতে compare function দিতে হয়
numbers.sort((a, b) => a - b); // ascending
console.log(numbers); // [1, 2, 5, 10, 20]
numbers.sort((a, b) => b - a); // descending
console.log(numbers); // [20, 10, 5, 2, 1]

// -------------------------------
// 5. includes() -> Array এর মধ্যে কোনো element আছে কিনা চেক করে (true/false রিটার্ন দেয়)
let colors = ["red", "green", "blue"];
console.log(colors.includes("green")); // true
console.log(colors.includes("yellow")); // false

// -------------------------------
// 6. indexOf() -> Array তে element এর প্রথম occurrence এর index দেয় (না থাকলে -1)
let names = ["Sajjad", "Ali", "Sajjad", "Rahim"];
console.log(names.indexOf("Sajjad")); // 0 (প্রথম occurrence)
console.log(names.indexOf("Rahim"));  // 3
console.log(names.indexOf("Karim"));  // -1

// -------------------------------
// 7. lastIndexOf() -> Array তে element এর শেষ occurrence এর index দেয়
console.log(names.lastIndexOf("Sajjad")); // 2 (শেষ occurrence)
console.log(names.lastIndexOf("Ali"));    // 1

// -------------------------------
// 8. fill() -> Array এর সব element কে নির্দিষ্ট value দিয়ে replace করে
let arr = new Array(5); // 5 লম্বা খালি array
arr.fill(0); // সবগুলোতে 0 বসাবে
console.log(arr); // [0, 0, 0, 0, 0]

let marks = [10, 20, 30, 40, 50];
marks.fill(99, 1, 4); 
// index 1 থেকে 3 পর্যন্ত 99 দিয়ে replace হবে
console.log(marks); // [10, 99, 99, 99, 50]

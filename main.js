// function moveZeros(arr) {
//   let result = [];
//   let zeros = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === 0) {
//       zeros++;
//     } else {
//       result.push(arr[i]);
//     }
//   }

//   for (let i = 0; i < zeros; i++) {
//     result.push(0);
//   }

//   return result;
// }

// function selectionSort(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     let minIndex = i;

//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[minIndex]) {
//         minIndex = j;
//       }
//     }

//     let temp = arr[i];
//     arr[i] = arr[minIndex];
//     arr[minIndex] = temp;
//   }

//   return arr;
// }

// function findLargest(arr) {
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }

//   return max;
// }

// function findSmallest(arr) {
//   let min = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) {
//       min = arr[i];
//     }
//   }

//   return min;
// }

// function reverseArray(arr) {
//   let result = [];

//   for (let i = arr.length - 1; i >= 0; i--) {
//     result.push(arr[i]);
//   }

//   return result;
// }

// function removeDuplicates(arr) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (!result.includes(arr[i])) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// function countEven(arr) {
//   let count = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       count++;
//     }
//   }

//   return count;
// }

// function sumArray(arr) {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }

//   return sum;
// }

// function linearSearch(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === target) {
//       return true;
//     }
//   }

//   return false;
// }



// // 1
// let prices = [30, 55, 100, 20, 75];
// let expensive = prices.filter(price => price > 50);
// console.log(expensive);

// // 2
// let scores = [60, 70, 80, 90];
// let bonusScores = scores.map(score => score + 5);
// console.log(bonusScores);

// // 3
// let numbers1 = [5, 3, 0, 8];
// let hasZero = numbers1.some(num => num === 0);
// console.log(hasZero);

// // 4
// let temperatures = [5, 12, 3, 20];
// let allPositive = temperatures.every(temp => temp > 0);
// console.log(allPositive);

// // 5
// let prices2 = [40, 60, 80];
// let sum = 0;

// prices2.forEach(price => {
//   sum += price;
// });

// let average = sum / prices2.length;

// prices2.forEach(price => {
//   console.log(price, price > average ? "above average" : "below average");
// });

// // 6
// let ages = [12, 18, 25, 16, 30];

// let ageWithText = ages.map(age => age + " წელი");
// console.log(ageWithText);

// let adults = ages.filter(age => age >= 18);
// console.log(adults);

// // 7
// let accountBalances1 = [1500, 2300, 800, 4500];
// let accountBalances2 = [1500, -300, 800, 4500];

// let hasDebt1 = accountBalances1.some(balance => balance < 0);
// let hasDebt2 = accountBalances2.some(balance => balance < 0);

// console.log(hasDebt1);
// console.log(hasDebt2);

// // 8
// let stock = [15, 20, 30, 12];
// let allInStock = stock.every(item => item > 10);
// console.log(allInStock);

// // 9
// let numbers2 = [1, 2, 3, 4, 5, 6];

// let evenNumbers = numbers2.filter(num => num % 2 === 0);
// let oddNumbers = numbers2.filter(num => num % 2 !== 0);

// let evenSum = 0;
// let oddSum = 0;

// evenNumbers.forEach(num => {
//   evenSum += num;
//   console.log(num);
// });

// oddNumbers.forEach(num => {
//   oddSum += num;
//   console.log(num);
// });

// console.log(evenSum);
// console.log(oddSum);

// // 10
// let studentScores = [55, 65, 90, 72, 40];

// studentScores.forEach((score, index) => {
//   console.log(index + 1, score);
// });

// let passed = studentScores.filter(score => score >= 60);
// console.log(passed);

// let allPassed = studentScores.every(score => score >= 60);
// console.log(allPassed);

// let hasHighScore = studentScores.some(score => score >= 90);
// console.log(hasHighScore);



// // 1
// let productPrice = [12, 45, 89, 27, 55];

// function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// function sumWithDiscount(sum) {
//   return sum - sum * 0.15;
// }

// let totalSum = sumArray(productPrice);
// let discountedSum = sumWithDiscount(totalSum);

// console.log(totalSum);
// console.log(discountedSum);


// // 2
// let randomNumbers = [];

// function fillRandomArray(arr, count, min, max) {
//   for (let i = 0; i < count; i++) {
//     arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
//   }
// }

// function calculateSum(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// function applyDiscountByRange(sum) {
//   if (sum >= 5 && sum < 200) {
//     return sum - sum * 0.05;
//   } else if (sum >= 200 && sum < 300) {
//     return sum - sum * 0.10;
//   } else if (sum >= 300 && sum < 400) {
//     return sum - sum * 0.20;
//   } else if (sum >= 400 && sum <= 500) {
//     return sum - sum * 0.30;
//   } else {
//     return sum;
//   }
// }

// fillRandomArray(randomNumbers, 10, 1, 50);

// let randomSum = calculateSum(randomNumbers);
// let discountedRandomSum = applyDiscountByRange(randomSum);

// console.log(randomNumbers);
// console.log(randomSum);
// console.log(discountedRandomSum);


// // 3
// let numbers = [];

// fillRandomArray(numbers, 7, 100, 200);

// let userNumber = Number(prompt("Enter a number between 1 and 10"));

// function divisibleNumbers(arr, num) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % num === 0) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }

// let divisible = divisibleNumbers(numbers, userNumber);

// console.log(numbers);
// console.log(divisible);



// // ===================== 1 =====================

// let productPrice = [12, 45, 89, 27, 55];

// function calculateSum(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// function calculateDiscountedSum(sum) {
//   return sum - sum * 0.15;
// }

// let total = calculateSum(productPrice);
// let discountedTotal = calculateDiscountedSum(total);

// console.log("Sum:", total);
// console.log("Sum - 15%:", discountedTotal);


// // ===================== 2 =====================

// let randomArray = [];

// function fillArray(arr, count, min, max) {
//   for (let i = 0; i < count; i++) {
//     let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
//     arr.push(randomNumber);
//   }
// }

// function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// function checkAndApplyDiscount(sum) {
//   if (sum >= 5 && sum < 200) {
//     return sum - sum * 0.05;
//   } else if (sum >= 200 && sum < 300) {
//     return sum - sum * 0.10;
//   } else if (sum >= 300 && sum < 400) {
//     return sum - sum * 0.20;
//   } else if (sum >= 400 && sum <= 500) {
//     return sum - sum * 0.30;
//   } else {
//     return sum;
//   }
// }

// fillArray(randomArray, 10, 1, 50);

// let randomSum = sumArray(randomArray);
// let discountedRandomSum = checkAndApplyDiscount(randomSum);

// console.log("Random Array:", randomArray);
// console.log("Sum:", randomSum);
// console.log("Discounted Sum:", discountedRandomSum);


// // ===================== 3 =====================

// let numbers = [];

// fillArray(numbers, 7, 100, 200);

// let userNumber = Number(prompt("Enter a number between 1 and 10"));

// function findDivisible(arr, num) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % num === 0) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }

// let divisibleNumbers = findDivisible(numbers, userNumber);

// console.log("Generated Numbers:", numbers);
// console.log("Divisible Numbers:", divisibleNumbers);


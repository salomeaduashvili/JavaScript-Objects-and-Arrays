//1. დაწერეთ პროგრამა, რომ იპოვოთ მასივის ყველა რიცხვის ჯამი.,
//1. Write a program to find the sum of all the numbers in an array.,

function arrSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  console.log(sum);
}

arrSum([10, 20, 30, 40, 50]);

//2. დაწერეთ პროგრამა მასივში რიცხვების საშუალოს საპოვნელად.,
//2. Write a program to find the average of numbers in an array.,

function arrAverage(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}

console.log(arrAverage([10, 20, 30, 40, 50]));

//3. დაწერეთ პროგრამა რიცხვების მასივის ზრდის მიხედვით დასალაგებლად.,
//3. Write a program to sort an array of numbers in ascending order.,

let arr = [100, 20, 340, 40, 5];
function sorted(arr) {
  return arr.sort((a, b) => a - b);
}

console.log(sorted(arr));

//4. დაწერეთ პროგრამა მასივში ყველაზე დიდი ელემენტის მოსაძებნად.,
//4. Write a program to find the largest element in an array.,

// example with algorithm

function arrMaxElement(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  console.log(max);
}
arrMaxElement([10, 20, 30, 40, 500, 50, 777]);

//example with Math.max() method

function arrMax(arr) {
  console.log(Math.max(...arr));
}

arrMax([10, 20, 30, 40, 500, 50]);

//5. დაწერეთ პროგრამა მასივის ყველაზე პატარა ელემენტის მოსაძებნად.,
//5. Write a program to find the smallest element of an array.,

// example with algorithm

function min(arr) {
  let minimum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (minimum > arr[i]) {
      minimum = arr[i];
    }
  }
  console.log(minimum);
}
min([20, 10, 50, 70, 90]);

//example with Math.min() method

function arrMin(arr) {
  console.log(Math.min(...arr));
}
arrMin([51, 26, 64, 78, 45, 3, 498]);

//6. დაწერეთ პროგრამა, რათა შეამოწმოთ, შეიცავს თუ არა მასივი კონკრეტულ ელემენტს.,
//6. Write a program to check whether an array contains a specific element.,

function arrIncludes(arr, x) {
  console.log(arr.includes(x));
}

arrIncludes([2, 5, 7, 9, "ten", false], 9);

//7. დაწერეთ პროგრამა მასივიდან ელემენტის ამოსაღებად.,
//7. Write a program to remove an element from an array.,

//example with removing the last element

function arrPop(arr) {
  return arr.pop();
}
let numberList = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 6];

console.log(arrPop(numberList));

//example with removing specific element

function removeElement(arr, i) {
  return arr.splice(i, 1);
}

let listOfNumbers = [3, 6, 9, 12, 15, 18, 19, 21, 24];

removeElement(listOfNumbers, 6);

//8. დაწერეთ პროგრამა მასივში კონკრეტული ელემენტის გავრცელების რაოდენობის დასათვლელად.,
//8. Write a program to count the number of occurrences of a particular element in an array.,

function countElement(arr, x) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === x) {
      count++;
    }
  }
  console.log(count);
}

countElement([2, 9, 45, 64, 9, 78, 12, 345, 9], 9);

//9. დაწერეთ პროგრამა, რომ იპოვოთ მასივის ყველა ლუწი რიცხვის ჯამი.,
//9. Write a program to find the sum of all even numbers in an array.,

function arrSumEven(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  console.log(sum);
}
arrSumEven([21, 20, 11, 10, 31, 30, 70, 71, 80, 51, 40]);

//10. დაწერეთ პროგრამა მასივში სიდიდით მეორე რიცხვის მოსაძებნად.,
//10. Write a program to find the second largest number in an array.,

function arrSecondMax(arr) {
  arr.sort((a, b) => a - b);
  return arr[arr.length - 2];
}

console.log(arrSecondMax([10, 20, 30, 40, 500, 50, 777]));

//11. დაწერეთ პროგრამა, რათა შეამოწმოთ არის თუ არა ორი მასივი ტოლი.,
//11. Write a program to check if two arrays are equal.,

function arrEquality(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

console.log(arrEquality([11, 22, 33, 44, 55], [11, 22, 33, 43, 55]));

//12. დაწერეთ პროგრამა რომ ორი სორტირებული მასივის შერთდეს და გახდეს ერთი მასივი რომელიც ასევე სორტირებული იქნება.,
//12. Write a program to merge two sorted arrays into one array that is also sorted.,

function concatArray(arr1, arr2) {
  let newArr = arr1.concat(arr2);
  return newArr.sort((a, b) => a - b);
}

console.log(concatArray([10, 30, 50, 70, 90], [20, 40, 60, 80, 100]));

//13. დაწერეთ პროგრამა სტრიქონების მასივის ანბანის მიხედვით დასალაგებლად.,
//13. Write a program to sort an array of strings alphabetically.,

function sortStr(arr) {
  console.log(arr.sort());
}

sortStr(["football", "basketball", "golf", "baseball", "rugby"]);

//14. დაწერეთ პროგრამა მრავალ მასივებს შორის საერთო ელემენტების მოსაძებნად.,
//14. Write a program to find common elements between multiple arrays.,

function arrSamelements(arr1, arr2, arr3) {
  let common = [];
  for (let number of arr1) {
    if (arr2.includes(number) && arr3.includes(number)) {
      common.push(number);
    }
  }
  console.log(common);
}

arrSamelements([10, 20, 30], [30, 40, 50], [30, 60, 90]);

//15. შექმენით ობიექტი სახელწოდებით car თვისებებით მარკის, მოდელისა და წლისთვის. დაბეჭდეთ ობიექტი კონსოლზე.,
//15. Create an object called car with properties for make, model, and year. Print the object to the console.,

let car = {
  make: "Nissan",
  model: "Skyline GT - R35",
  year: 2025,
};

console.log(car);

//16. დაამატეთ მეთოდი car ობიექტს სახელწოდებით start, რომელიც ბეჭდავს "The car is starting!" როდესაც გამოძახება. გამოიძახეთ დაწყების მეთოდი.,
//16. Add a method to the car object called start that prints "The car is starting!" when called. Call the start method.,

car.start = function () {
  console.log("The car is starting!");
};

car.start();

//17. შექმენით სხვა ობიექტი სახელად Person სახელის, ასაკისა და ქალაქის თვისებებით. დაბეჭდეთ სახელის თვისება წერტილის გამოყენებით.,
//17. Create another object named Person with properties of name, age, and city. Print the name property using a dot.,

let person = {
  name: "Salome",
  age: 26,
  city: "Tbilisi",
};

console.log(person.name);

//18. დაამატეთ ახალი თვისება სახელწოდებით job, Person ობიექტს და მიანიჭეთ მას მნიშვნელობა. დაბეჭდეთ განახლებული ობიექტი.
//18. Add a new property called job to the Person object and assign a value to it. Print the updated object.

person.job = "Detective";

console.log(person);

// 1. FOREACH
// 2. MAP
// 3. FILTER
// 4. REDUCE

// const nameOfHeroes = heroes.forEach(function (val) {
//   return val;
// });
// console.log(nameOfHeroes);//undefined

// const nameOfHeroes = arr.map((singleValue) => console.log(singleValue + 10));

let heroes = ["saktiman", "ironman", "hulk", "thor"];

let arr = [1, 2, 3, 4, 5, 6];

// arr.filter(function(){})

// let FilteredValue = arr.filter((val) => val < 8);
// let newHero = heroes.filter((val) => val == "hulk");
// console.log(newHero);

//&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&& REDUCE
let result = arr.reduce(function (acc, curVal) {
  console.log(`Acc Val Is : ${acc} || CurVal is : ${curVal}`);
  return acc + curVal;
});
// console.log(result);

//B%%%%%%%%%%%%%%%%%%%5 REST OPERATOR

// accept =>> rest
// function sum(...num) {
//   console.log(num);
// }

// sum(5, 6, 7, 3, 4, 5, 6, 7, 8, 9, 0, 11, 23);

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [11, 22, 33, 44, 55];
let arr3 = [111, 222, 333, 444, 555];

//%%%%%%%%%%%%%%%%%%%%% SPREAD OPERATOR

// let result = arr1.concat(arr2).concat(arr3)
// let result = [...arr1, ...arr2, ...arr3];

// OPERATOR

// 1. ARITHMETIC OPERATOR =>> ( +, - , *, % , /)
// 2. ASSIGNMENT OPERATOR =>>( = ,+=, -=)
// 3. LOGICAL OPERATOR    =>>( <, > ,==, )
// 4.                         and(&&), or (||), not (!)

// OR => ya
// true false  true
// true true   true
// false true  true
// false false false

// AND => aur
// true  false false
// false true  false
// true  true  true
// false false false

// html and css

// console.log(num1 === num2);

// CONDITIONAL STATEMENT

// let num1 = false;
// let num2 = false;

// if (num1 || num2) {
//   console.log("Yess!!!!!! ");
// } else {
//   console.log("No!!!!!!!!!");
// }

let price = 199;

if (city === "raipur") {
  console.log("you Are From Raipur so you can do anything");
} else {
  console.log("you Are not !! From Raipur so you can do anything");
}

// 1. switch (key) {
//   case value:
//     break;
//   default:
//     break;
// }

// LOOP
// 1. for
// 2. while
// 3. do while
// 4. for of
// 5. for in

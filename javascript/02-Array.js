let myArr = [1, 22, 33, 44, 55];
let myNewArr = ["saktiman", "spiderman", "iromnam", "hulk"];
console.log(myArr);
// indexing ->
// Array[index value]
console.log(myArr[1] * 10);
console.log(myNewArr.length);
console.log(myArr.length);
console.log(myNewArr.push('superman'));
console.log(myNewArr);
// 2. OBJECT
let myObj = {
  userName: "Avish",
  city: "Durg",
  isLogedIn: false,
  Age: 22,
  salary: null,
  myLang: ["hindi", "english", "html"],
};
console.log(myObj);
console.log(myObj.userName);
console.log(myObj.myLang[1]);
myObj.city = "Raipur";
console.log(myObj.city);
myObj.isLogedIn = true;
console.log(myObj.isLogedIn);
// 3. FUNTION
// fn declaration
function pritMyName() {
  //defination
  console.log("My Name IS Avish Educom");
}

// calling funtion
pritMyName();
pritMyName();
pritMyName();
pritMyName();
pritMyName();
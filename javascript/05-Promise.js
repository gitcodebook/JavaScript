// const promiseOne = new Promise((resolve, reject) => {
//   console.log("Promise One Is completed !!!");
//   resolve();
// });
// promiseOne.then(() => console.log("Promise one is consumed !!"));
// const promiseTwo = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve({ userName: "avish", pass: 123 });
//   }, 2000);
// });

// promiseTwo.then((val) => console.log(val));
// const promiseThree = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let error = true;
//     if (error) {
//       reject("Something Went Wrong !!!");
//     } else {
//       resolve({ userName: "avish", pass: 123 });
//     }
//   }, 2000);
// });

// promiseThree.then((res) => console.log(res)).catch((err) => console.log(err));
// const promiseFour = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let error = false;
//     if (error) {
//       reject("Something Went Wrong !!!");
//     } else {
//       resolve({ userName: "avish", pass: 123 });
//     }
//   }, 2000);
// });

// // async function resolvePromiseFour() {}

// const resolvePromiseFour = async () => {
//   try {
//     let response = await promiseFour;
//     console.log(response);
//   } catch (error) {
//     // console.log(`Error While Resolving Promise : ${error}`);
//     console.log(error);
//   }
// };

// resolvePromiseFour();

// let response = fetch("https://fakestoreapi.com/products");
// async function cunsumePromise() {
//   try {
//     let res = await response;
//     let data =await res.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// cunsumePromise();

// Day 1

// part 1

// let arr = [15,8,25,3,10];

// function findMin(arr) {
//     let min = arr[0]
//     for(let i of arr) {
//         if(i < min) {
//             min = i
//         }
//     }
//     return min
// }
// console.log(findMin(arr))

// function countOdd(arr) {
//     let count = 0;
//     for(let i of arr) {
//         if(i % 2 !== 0) {
//             count++
//         }
//     }
//     return count;
// }
// console.log(countOdd(arr))

// part 2

// let numbers = [5,10,15,20,25]

// let newArr = numbers.map((val) => {
//     return val + 10
// })
// console.log(newArr)

// let greaterNo = numbers.filter((val) => {
//     return val > 15
// })
// console.log(greaterNo)

// let sum = numbers.reduce((acc,val) => {
//     return acc + val
// },0)
// console.log(sum)

// part 3

// function greet(name) {
//     console.log(name)
// }
// function processUser(name,callback) {
//     callback(name)

// }
// processUser("Hukesh",greet)

// part 4

// let student = {
//     name: "Lucky",
//     marks: [70,80,90]
// };

// function showResult(student) {
//     let {name,marks} = student;

//     let total = marks.reduce((acc,val) => {
//         return acc + val
//     },0)

//     let average = total / marks.length

//     return `${name} average marks: ${average}`

// }
// console.log(showResult(student))

// Day 2

// part 1

// function profile(username,password) {
//     return new Promise((resolve,reject) => {
//     if(username === "Hukesh" && password === 1234) {
//         resolve("Login Successful")
//     }else {
//         reject("Login Failed")
//     }
// })
// }

// async function login(username,password) {

//         try{
//             let result = await profile(username,password)
//             console.log(result)
//             console.log("Dashboard Loaded")
//             console.log("Welcome User")
//         }
//         catch(error) {
//             console.log(error)

//         }

//     }
//    login("Hukesh",1234)

// part 2

// let arr = [12,5,20,8,15,3]

// function findMax(arr) {
//     let max = arr[0];
//     for(let i of arr) {
//         if(i >= max) {
//             max = i
//         }
//     }
//     return max
// }
// console.log(findMax(arr))

//  let arr = [12,5,20,8,15,3]

// function findMin(arr) {
//     let min = arr[0];
//     for(let i of arr) {
//         if(i <= min) {
//             min = i
//         }
//     }
//     return min
// }
// console.log(findMin(arr))

// function evenNo(arr) {
//     let count = 0;
//     for(let i of arr) {
//         if(i % 2 === 0) {
//             count++
//         }
//     }
//     return count
// }
// console.log(evenNo(arr))

// function getTotal(arr) {
//     let sum = 0
//     for(let i of arr) {
//         sum += i;
//     }
//     return sum
// }
// console.log(getTotal(arr))

// part 3

// part 4

// let student = {
//     name : "Hukseh",
//     marks : [2,3,5],
//     city : "Nagpur"
// }

// function showResult(student) {
//     let {name,marks,city} = student

//     let mark = 0;

//     for(let i of marks) {
//         mark += i
//     }

// }

// day 1 5/10/26

// function evenOdd(num) {
//         if(num % 2 === 0) {
//             return "Even"
//         }else {
//             return "Odd"
//         }
//     }
// console.log(evenOdd(3))

// let arr = [1,2,3,4]

// function sumarr(arr) {
//     let sum = 0
//     for(let i of arr) {
//         sum += i

//     }
//     return sum
// }
// console.log(sumarr(arr))

// let arr = [1,2,3,4,5,6]

// function maxNo(arr) {
//     let max = arr[0]
//     for(let i of arr) {
//         if(i > max) {
//              max = i ;

//             }
//     }
//     return max
// }
// console.log(maxNo(arr))

// let arr = [1,2,3,4,5,6]

// function countEven(arr) {
//     let count = 0;

//     for(let i of arr) {
//         if(i % 2 === 0) {
//             count++
//         }
//     }
//     return count
// }

// console.log(countEven(arr))

// day 2 6/11

// let arr = [2, 5, 8, 3, 10, 7];

// let evenNo = arr.filter((val) => {
//   return val % 2 === 0;
// });
// console.log(evenNo);

// let doubleNo = arr.map((val) => {
//     return val * 2
// })
// console.log(doubleNo)

// let totalSum = arr.reduce((acc,val) => {
//     return acc + val
// },0)

// console.log(totalSum)

// let number = arr.filter((val) => {
//     return val > 5
// })
// console.log(number)

// // 2.

// let student = {
//     name: "Lucky",
//     age: 24,
//     city: "Nagpur",
//     marks:[70,80,90]
// };

// console.log(student.name,student.city)

// let {name,city} = student;
// console.log(name,city)

// let {marks} = student

// let total = marks.reduce((acc,val) => {
//     return acc + val
// },0)

// console.log(total)

// console.log(`${name} from ${city} scored ${total} marks.`)

// // 3.

// let a = [10,20,30]
// let b = [40,50,60]

// let copy = [...a,...b]
// console.log(copy)

// function sumAll(...numbers) {
//     let sum = numbers.reduce((acc,val) => {
//         return acc + val
//     },0)
//     return sum
// }
// console.log(sumAll(10,20,30,40))

// // function studentResult(student) {

// //     let {name} = student

// //     let {marks} = student

// //     let total = marks.reduce((acc,val) => {
// //         return acc + val
// //     },0)

// //     let average = total / marks.length

// //     return `${name} scored average ${average} marks.`

// // }
// // console.log(studentResult(student))

// day 3 11/11

// let heading = document.querySelector("#head")

// let button = document.querySelector("#btn")

// let bgButton = document.querySelector("#bgbtn")

// button.addEventListener("click",function() {
//     heading.innerText = "Hello Lucky"

// })

// bgButton.addEventListener("click",function() {
//         document.body.classList.toggle("mode")
//     })

// 3.

// let increaseBtn = document.querySelector("#inc")
// let decreaseBtn = document.querySelector("#decre")
// let resetBtn = document.querySelector("#res")

// let counters = document.querySelector("#counterBtn")

// let count = 0

// increaseBtn.addEventListener("click",function() {

//     count++
//     counters.innerText = "Count = " + count

// })

// decreaseBtn.addEventListener("click",function() {

//     if(count > 0) {
//         count--;
//         counters.innerText = "Count = " + count
//     }

// })

// resetBtn.addEventListener("click",function() {

//     count = 0
//     counters.innerText = "Count = " + count
// })

// 4.

// let input = document.querySelector("#inp")
// let button = document.querySelector("#btn")
// let order = document.querySelector("#orders")
// let counter = document.querySelector("#counters")

// let count = 0

// counter.innerText = "Total tasks = " + count

// button.addEventListener("click",function() {
//     if(input.value.trim() === "") {
//         return
//     }
//     let li = document.createElement("li")

//     li.innerText = input.value

//    let delBtn = document.createElement("button")

//    delBtn.innerText = "Delete"

//    count++;
//    counter.innerText = "Total tasks = " + count

//    delBtn.addEventListener("click",function() {

//     li.remove()

//     count--;
//    counter.innerText = "Total tasks = " + count

//    })

//     li.append(delBtn)
//     order.append(li)
//     input.value = ""
//     input.focus()

// })

// day 4

// function greet(name,callback) {
//     callback(name)
// }

// function sayHello(user) {
//     console.log("Hello " + user)
// }

// greet("Lucky",sayHello)

// function processUser(name,callback) {
//     callback(name);
// }

// function sayHello(user) {
//     console.log("Hello " + user + " Welcome back!")
// }

// processUser("Lucky",sayHello)

// let arr  = [2,4,6,8];

// function arrNo(arr,callback) {
//     callback(arr)
// }

// function double(square) {
//     for(let i of square) {
//         console.log(i * 2)
//     }
// }
// arrNo(arr,double)

// function processUser(name,callback) {
//     callback(name)
// }

// function sayHello(user) {
//     console.log("Hello " + user + ", welcome back!")
// }

// processUser("Lucky",sayHello)

// const myPromise = new Promise((resolve,reject) => {
//     resolve("Login Successful")
// })
// myPromise.then((result) => {
//     console.log(result)
// })

// const myPromise = new Promise((resolve,reject) => {
//     // resolve("Successful")
//     reject("Unsuccessful")
// })
// myPromise.then((result) =>{
//     console.log(result)
// })
// .catch((error) =>{
//     console.log(error)
// })

// let myPromise = new Promise((resolve,reject) =>{
//     resolve("Login Successful")

// })
// myPromise.then((result) => {
//     console.log(result)

//     return "User Data Fetched"
// })
// .then((result) => {
//     console.log(result)

//     return "Dashboard Opened"
// })
// .then((result) => {
//     console.log(result)
// })

// 2.

// let arr = [1,2,3,4,5,6]

// let evenNo = arr.filter((val) => {
//     return val % 2 === 0
// })
// console.log(evenNo)

// let arr = [2,4,5]

// let square = arr.map((val) => {
//     return val * val
// })

// console.log(square)

// let arr = [1,2,3,4,5,6]

// let sum = arr.reduce((acc,val) => {
//     return acc + val
// },0)

// console.log(sum)

// let profile = {
//     name: "Hukesh",
//     age: 24
// }

// let {name,age} = profile
// console.log(name,age)

// function greet(name) {
//     console.log(`Hello ${name}`)
// }

// function user(name,callback) {
//     callback(name)
// }

// user("Lucky",greet)

// let myPromise = new Promise((resolve,reject) => {
//     resolve("successful")
//     // reject("error")
// })

// myPromise.then((result) => {
//     console.log(result)
//     return "Promise chaining completed"
// })
// .then((result) => {
//     console.log(result)
// })
// .catch((error) => {
//     console.log(error)
// })

// Fundamentals + Function

// Session -1

// 1.
// function checkEvenOdd(num) {
//     if(num % 2 === 0) {
//         return "Even"
//     }else {
//         return "Odd"
//     }

// }
// console.log(checkEvenOdd(10))
// console.log(checkEvenOdd(7))

// 2.

// function sumArray(arr) {
//     let total = 0
//     for(let i of arr) {
//         total += i

//     }
//     return total
// }
// console.log(sumArray([10,20,30]))
// console.log(sumArray([5,5,5]))

// 3.
// let arr = [10,45,20,8]
// function findMax(arr) {
//     let max = arr[0]
//     for(let i of arr) {
//         if(i > max) {
//             max = i
//         }
//     }
//     return max

// }

// console.log(findMax(arr))

// 4.
// let arr = [1,3,5]

// function countEven(arr) {
//     let count = 0
//     for(let i of arr) {
//         if(i % 2 === 0) {
//             count++
//         }
//     }
//     return count
// }
// console.log(countEven(arr))

// 10/12 session 2 Array + map + filter + reduce

// 1.
// let numbers = [2,4,6,8];

// let doubleNumber = numbers.map((arr) => {
//     return arr * 2;
// })
// console.log(doubleNumber)

// 2.
// let number = [1,2,3,4,5,6,7,8];

// let getEvenNumber = number.filter((arr) => {
//     return arr % 2 === 0;
// })
// console.log(getEvenNumber)

// 3.
// let numbers = [10,20,30,40];

// let total = numbers.reduce((acc,arr) => {
//     return acc + arr
// },0)
// console.log(total)

// 4.
// let students = [
//     {name: "Lucky", marks: 85},
//     {name: "Dev", marks: 45},
//     {name: "Nehal", marks: 75},
//     {name: "Aman", marks: 35},
// ]

// let greaterMarks = students.filter((student) => {
//     return student.marks > 50

// })
// console.log(greaterMarks)

// let studentName = greaterMarks.map((student) => {
//     return student.name
// })
// console.log(studentName)

// 11/12 Session 3 - Object and ES6

// 1.
// const student = {
//     name: "Lucky",
//     age: 24,
//     course: "Bsc IT",
//     age : 25,
//     city: "Nagpur"

// }

// console.log(student.name)

// console.log(student.age)

// console.log(student)

// 2.
// const product = {
//     productName: "Laptop",
//     price: 45000,
//     brand: "HP"
// };

// let {productName,price,brand} = product

// console.log(productName,price,brand)

// 3.

// const user = {
//     name: "Lucky",
//     age:24
// };

// const extraInfo = {
//     city: "Nagpur",
//     role: "Developer"
// };

// const profile = {...user,...extraInfo};

// console.log(profile)

// 4.

// function calculateTotal(...prices) {

//     let total = prices.reduce((acc,val) => {
//         return acc + val

//     },0)

//     console.log(total)
// }
// calculateTotal(100,200,300)
// calculateTotal(50,50,100)

// 13/12 DOM + Events

// 1.
// let head = document.querySelector("#heading")

// head.innerText = "Welcome to JavaScript"

// 2.
// let head = document.querySelector("#counts")
// let button = document.querySelector("#btn")

// let count = 0

// button.addEventListener("click",function() {

//     count++;
//     head.innerText = "Total No = " + count

// })

// 3.

// let input = document.querySelector("#username")

// let button = document.querySelector("#submit")

// let head = document.querySelector("#output")

// button.addEventListener("click",function() {

//      if(input.value.trim() !== "") {
//         head.innerText = "Hello " + input.value

//     }else {
//          head.innerText = "Please enter your name"

//     }

// })

// 4.

// let input = document.querySelector("#studentName")

// let button = document.querySelector("#addBtn")

// let order = document.querySelector("#studentList")

// button.addEventListener("click",function() {

//     if(input.value.trim() === "") {
//         return
//     }

//     let list = document.createElement("li")
//     list.innerText = input.value

//     let delBtn = document.createElement("button")
//     delBtn.innerText = "Delete"

//     delBtn.addEventListener("click",function() {
//         list.remove()
//     })

//     order.append(list)
//     list.append(delBtn)
//     input.value = ""
//     input.focus()

// })

// 15/12 Async js + Fetch API

// 1.

// function greet(name) {
//     return "Hello " + name
// }

// function processUser(name, callback) {
//     return callback(name)

// }

// console.log(processUser("Lucky",greet))

// 2.

// let login = new Promise((resolve,reject) => {

//     resolve("Login Successful")
//     // reject("Login Failed")
// })
// login
// .then((msg) => {
//     console.log(msg)
// })
// .catch((error) => {
//     console.log(error)
// })

// 3.

// async function getData() {
//     try {
//         let result = await login
//         console.log(result)

//     }
//     catch(error) {
//         console.log(error)

//     }

// }
// getData()

// 4.

// async function getUsers() {
//     try {
//         let response = await fetch("https://jsonplaceholder.typicode.com/users")

//         if (!response.ok) {
//             throw new Error("Error Data")

//         }
//         let users = await response.json()

//         users.forEach((user) => {
//             console.log(user.name + " - " + user.email + " - " + user.address.city)

//         })
//     }
//     catch(error) {
//         console.log(error)

//     }
// }
// getUsers()

// 23/12 Session 6 Mixed Practice

// 1.

// let arr = [2, 3, 4, 5, 6];

// function getEvenSquares(arr) {
//     let result = []

//     for( let i of arr) {
//         if(i % 2 === 0) {
//             result.push (i * i)

//     }
//     }

//     return result

// }
// console.log(getEvenSquares(arr))

// 2.

// const employee = {
//     name: "Lucky",
//     salary: 25000,
//     skills: ["HTML","CSS","JavaScript"]
// };

// const {name,salary} = employee
// console.log(name,salary)

// const {skills} = employee
// console.log(skills[0])

// let copy = {
//     ...employee,
//     salary: 3000

// }
// console.log(copy)

// 3.

// const students = [
//     {name: "A", marks: 80 },
//     {name: "B", marks: 70 },
//     {name: "C", marks: 90 }

// ];

// function getTotalMarks(students) {

//     let Total = students.reduce((acc,val) => {
//         return acc + val.marks
//     },0)
//     return Total
// }
// console.log(getTotalMarks(students))

// 4. 24/12 Mixed Practice

// let input = document.querySelector("#inp")

// let counter = document.querySelector("#count")

// // let count = 0

// input.addEventListener("input",function() {

//     if(input.value.length > 50) {
//         input.value = input.value.slice(0,50)
//     }
//     counter.innerText = "Count No = " + input.value.length

// })

// 5.

// async function getData() {
//     try{
//         let response = await fetch("https://jsonplaceholder.typicode.com/users")

//         if(!response.ok) {
//             throw new Error("error message")
//         }

//         let users = await response.json()

//         users.forEach((user) => {
//             if(user.address.city === "Gwenborough") {
//                 console.log(user.name + "-" + user.email)
//             }
//         })

//     }
//     catch (error){
//         console.log(error)

//     }

// }
// getData()

// session 7 28/12

// let data = new Promise((resolve,rejcet) => {

//     resolve("Data Received")

// })

// async function getData() {
//         let result = await data
//         console.log(result)

//     }

//     getData()

// let promise = new Promise((resolve,reject) => {
//     reject("Something went wrong")
// })

// async function getData() {

//     try {
//         let result = await promise
//         console.log(result)

//     }
//     catch(error) {
//         console.log(error)

//     }

// }
// getData()

// 3.

async function getUser() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("response.ok");
    }

    let users = await response.json();

    users.forEach((user) => {
      if (user.address.city === "Gwenborough") {
        console.log(user.name + "-" + user.email);
      }
    });
  } catch (error) {
    console.log(error);
  }
}
getUser();

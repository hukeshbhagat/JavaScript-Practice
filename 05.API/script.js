// 2/12

// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response) => {
//     if (!response.ok) {
//         throw new Error("Something went wrong")
//     }
//     return response.json

// })

// .then((users) => {
//     console.log(users)

// })

// .catch((error) => {
//     console.log(error.message)
// })



// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response) => {
// return response.json()
// })

// .then((users) => {
//     console.log(users)

// })

// .catch((error) => {
//     console.log(error)
// })





async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

       const users = await response.json()

       console.log(users)


    }
    
    catch(error) {
        console.log(error)
    }
    
}

getUsers()




// Asynchronous programming

// PROMISE

const promiseExample = new Promise((resolve, reject) => {

    const allWentWell = true;

    if(allWentWell === true) {
        resolve("All things went well")
    } else {
        reject("Oops Something went wrong")
    }
});

console.log(promiseExample)

const promise4 = new Promise((resolve, reject) => {

    const randomNumber = Math.floor(Math.random() * 10);

    setTimeout(() => {
        if(randomNumber < 4) {
            resolve("Well done You guessed right")
        } else {
            reject("Ooop! Guessed wroned")
        }
    }, 2000)
});

// EXAMPLE 2 promise

const promise = new Promise((resolve, reject) => {
    resolve("Well Done! Promise One is Resolved")
});

const promise2 = new Promise((resolve, reject) => {
    resolve("Well done promise2 has been resolved")
})

const promise3 = new Promise((resolve, reject) => {
    reject("Well done promise3 has been rejected")
})


promise.then((value) => {
    console.log(value)
    return promise2
})
.then((value) => {
    console.log(value)
    return promise3
})

.catch((error) => {
    console.log(error)
});

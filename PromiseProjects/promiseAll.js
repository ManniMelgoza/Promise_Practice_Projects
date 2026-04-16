const promiseOne = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise ONE RESOLVED")
    }, 2000)
});

const promiseTwo = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise TWO Reswolved")
    }, 1500)
});

promise.all([promiseOne, promiseTwo])
.then((data) => {
    console.log(data[0], data[1])
})
.catch((error) => {
    console.log(error)
})

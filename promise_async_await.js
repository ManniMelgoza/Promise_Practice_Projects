// Promises 3 states

// const myPromise = new Promise((resolve, reject) => {

//     const error = false;

//     if (!error){
//         resolve("yes! resolved the promise!");
//     } else {
//         reject("No rejected the promise")
//     }
// });

// myPromise.then(value => {
//     return value + 1
// })
// .then(newValue => {
//     console.log(newValue)
// })
// .catch( err => {
//     console.error(err)
// })


// const myNextPromise = new Promise((resolve, reject) => {

//     setTimeout(function() {
//         resolve("myNextPromise resolved")
//     }, 3000)
// })

// myNextPromise.then(value => {
//     console.log(value)
// });

// myPromise.then(value => {
//     console.log(value)
// });


// pending state of Promise

        // const users = fetch("https://jsonplaceholder.typicode.com/users")

        // // pending
        // console.log(users);


        // fetch("https://jsonplaceholder.typicode.com/users")
        // .then(response => {
        //     // console.log(response);
        //     return response.json();
        // })
        // .then(data => {
        //     // console.log(data)
        //     data.forEach(user => {
        //         console.log(user)
        //     })
        // });



// ASYNC AWAIR

// const myUsers = {
//     userList: []
// }
// myCoolFunction = async () => {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const jsonUserData = await response.json();
//     console.log(jsonUserData);

//     return jsonUserData;
// }

// // myCoolFunction();

// const anotherFucn = async () => {
//     const data = await myCoolFunction();
//     myUsers.userList = data;

//     console.log(myUsers.userList)
// };

// anotherFucn();
// console.log(myUsers.userList)


// workflow function

const getAllUserEmails = async () => {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonUserData = await response.json();

    const userEmailArray = jsonUserData.map(user => {
        return user.email;
    });

    // console.log(userEmailArray);
    // return userEmailArray;
    // with in the async func the non async fun will be called when the async func is called
    postToWebPage(userEmailArray)
};


const postToWebPage = (data => {
    console.log(data);
});


getAllUserEmails();

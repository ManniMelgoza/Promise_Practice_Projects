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


// NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE
// NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE
// NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE NEW PROMISE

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


// pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise
// pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise
// pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise  pending state of Promise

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



// ASYNC AWAIR ASYNC AWAIRASYNC AWAIRASYNC AWAIR ASYNC AWAIR ASYNC AWAIR
// ASYNC AWAIR ASYNC AWAIRASYNC AWAIRASYNC AWAIR ASYNC AWAIR ASYNC AWAIR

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


// workflow function workflow functionworkflow functionworkflow functionworkflow function
// workflow function workflow functionworkflow functionworkflow functionworkflow function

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


// 2nd Param of a fetch is an object

const getDadJoke = async () => {
    const response = await fetch("https://icanhazdadjoke.com", {
        method: "GET",
        headers: {
            Accept: "application/json"
        }
    });

    // This is the variable that will be watiing for the promise data from the response fetch call
    const jsonJokeData = await response.json();

    console.log(jsonJokeData);
};

getDadJoke();


// POST DATA


const jokeObject = {
    id: 'dp4Tfqciiib',
    joke: 'Got a new suit recently made entirely of living plants. I wasn’t sure at first, but it’s grown on me'}

const postData = async (jokeObj) => {
    const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(jokeObj)
    });

    const jsonResponse = await response.json();

    console.log(jsonResponse);
};

postData(jokeObject)


// REQUEST JOKE

const getDataFromForm = () => {
    const requestedObject = {
        firstName: "Rosco",
        lastName: "Wasco",
        catagories: ["Nerdy"]
    };
    return requestedObject;
}

// This will return a builtRequestURL that passed the obj as a param
const builtRequestURL = (requestData) => {
    // the url is build with the data of the objext that is passed
    return `url?firstName=${requestData.firstName}&lastName=${requestData.lastName}&limitTp=${requestData.catagories}`;
}

//
const requestJoke = async ( firstName, lastName ) => {
    // this variable is a promise waiting on the fetch call
    const response = await fetch(`url?firstName=${firstName}&lastName=${lastName}&limitTo=[nerdy]`);

    // This is a promise that is wating for the response variable that is another promise to be fufilled
    const jsonResponse = await response.json();

    // This will simplyfy the access fo the joke nested obj
    const jokeValue = jsonResponse.value.joke;

    // Calls the pastJokePage that will pring the joke to the page 
    postJokeToPage(jokeValue)
}

const postJokeToPage = (joke) => {
    console.log(joke);
}

// Procdural "workflow" function

const processJokeRequest = async () => {
    // OBJ of data from the request funciton
    const requestData = getDataFromForm();
    // This will hold the url value after the url is built make sure to to pass the object being held by the requestData variable
    const requestUrl = builtRequestURL(requestData);
    // then we await the requestJoke with the param of url
    await requestJoke(requestUrl);
    // when eveything is ran finished will appear
    console.log("finished")
};

processJokeRequest();

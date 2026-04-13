// 1create a promise

const p = new Promise((resolve, rejected) => {

    const numberOfCostumers = 1;

    if (numberOfCostumers > 5) {
        resolve('Success') // fufilled with value
    } else {
        rejected('Not enough promotions') //failured with reason
    }
});

// 2 consume a promise with .then() & .catch()

p.then( value => {
    console.log(value)
}). catch (reason => {
    console.log(reason)
});


// 3 Consume a promise with async/await & try/catch
const checkresultPromise = async () => {
    try {
        const value = await p;
        console.log(value);
    } catch (reason) {
        console.log(reason)
    }
};

checkresultPromise();


// 4 Why & where ise promises in web dev

// Frontend: FetchAPI and aios lib
// backend: reading files


// 5 FetchAPI (most common ex)
//fetch wtih return a promise
// opetion 1
// const fetchPromise = fetch("'url")
fetch("'url")
    .then(res => {
        if (!res.ok) {
           return  Promise.reject('4XXX or 5XX problem'); //promise will be imedialty rejected
        //    or

            // console.log("Problem")
            // return;
        }

        return res.json();

    })
    .then(data => {
        console.log(data.data[2].email)
    })
    .catch( error => console.log(error))

// Promise.all / Promise.any

Promise.all({
    fetchPhotoPromise,
    fetchCommentsPromsie
}) .then( values => {
    // render post
});

Promise.any([
    fetchPhotoPromise1,
    fetchCommentsPromsie2
]). then(value => {
    // do something 
})

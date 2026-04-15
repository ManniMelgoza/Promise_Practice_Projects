
// asynchronous code

// setTimeout(() => {
//     console.log("ice cream")
// }, 2500)

// regular function format
/*
function testFun(params){};

let expressionFun = (params) => {};
 */


// EXAMPLES

function one (call_two) {
    console.log( "step 1 completed");
    call_two()
}

function two () {
    console.log("step 2")
}

one(two)
// two()


// CALLBACK EXANPLE

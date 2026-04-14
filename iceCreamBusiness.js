
let stocks = {
    Fruits: ["apple", "grapes", "bananas", "oranges"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "sprinkles"]
};


let order = (fruitName, call_production) => {
    setTimeout(() => {
        console.log(`${stocks.Fruits[fruitName]} was seletec`)

        call_production();
    },2000)

};


// EXAMPLE OF CALLBACK HELLLLLLLL

let production = () => {

    setTimeout(() => {
        console.log("Production has started")

        setTimeout(() => {
            console.log("the fruit has being chopped")
            setTimeout(() => {
                console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added`)
                setTimeout(() => {
                    console.log("Machine was started")
                    setTimeout(() => {
                        console.log(`ice cream was placed on a ${stocks.holder[0]}`)
                        setTimeout(() => {
                            console.log(`${stocks.toppings[0]} was added as toppings`)
                            setTimeout(() => {
                                console.log("Serve ice cream")
                            },2000)
                        },3000)
                    },2000)
                },1000)
            },1000)
        },2000)
    })

};


order(0, production);



// PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE
// PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE
// PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE PROMISE STRUCTURE


                    /*     A PROMISE is made

                              pendoing

                             /       \
                            /         \
                        Resolved    Rejected
                            |           |
                            |           |
                          .then         |
                            |           |
                          .then      .catch
                            \           /
                              .finally

                    */



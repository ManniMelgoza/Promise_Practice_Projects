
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


let stocks = {
    Fruits: ["apple", "grapes", "bananas", "oranges"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "sprinkles"]
};

let isShopOpen = true;

let order = (time, work) => {
    return new Promise ((resolve, reject) => {
        if (isShopOpen) {
            setTimeout(() => {
                resolve(work())
            }, time)
        } else {
            reject( console.log('our shop is closed'))
        }
    });
}

order(2000, () => {
    console.log(`${stocks.Fruits[0]} was selected`)
})
.then(() => {

    return order(0000, () => {
        console.log("Production has started")
    })
})
.then(() => {
    return order(2000, () => {
        console.log("The food was chopped")
    })
})
.then(() => {
    return order(1000, () => {
        console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was selected.`)
    })
})
.then(() => {
    return order(1000, () => {
        console.log("Start the machine")
    })
})
.then(() => {
    return order(1000, () => {
        console.log(`icea cream placed on ${stocks.holder[0]}`)
    })
})
.then(() => {
    return order(3000, () => {
        console.log(`${stocks.toppings[0]} was selected`)
    })
})
.then(() => {
    return order(1000, () => {
        console.log('ice Cream was served')
    })
})

.catch(() => {
    console.log("Customer Left")
})

.finally(() => {
    console.log("Day, ended shop is closed")
})

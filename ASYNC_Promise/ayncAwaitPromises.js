
let stocks = {
    Fruits: ["apple", "grapes", "bananas", "oranges"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "sprinkles"]
};

let isShopOpen = true;


// let order = () => {

//     return new Promise((resolve, reject) => {

//         if (){
//             resolve()
//         } else {
//             reject()
//         }
//     })
// }

// order()
// .then()
// .then()
// .catch()
// .finally()


// async function order(){
//     try {
//         await abc;

//     } catch (error) {
//         console.log("abc doesnt exist", error)
//     }
//     finally{
//         console.log("Runs code anyways")
//     }
// };

// order()


// let toppingChoice = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(

//                 console.log("which topping would you love?")
//             )
//         }, 3000)
//     });
// };

// async function kitchen () {

//     console.log("A")
//     console.log("B")
//     console.log("C")

//     await toppingChoice();

//     console.log("D")
//     console.log("E")

// };

// kitchen()

// console.log("doing the dishes")
// console.log("cleaning the table")
// console.log("taking order")


function time(ms){
    return new Promise((resolve, reject) => {
        if (isShopOpen){
            setTimeout(resolve, ms)
        } else {
            reject(console.log("show is closed"))
        }
    });
}

async function kitchen(){
    try {
        await time(2000)
        console.log(`${stocks.Fruits[0]}`)

        await time(0000)
        console.log("start the production")

        await time(2000)
        console.log("cut the fruit")

        await time(1000)
        console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]}`);

        await time(1000)
        console.log("start amchine")

        await time(2000)
        console.log(`ice cream placed on ${stocks.holder[0]}`);

        await time(3000)
        console.log(`${stocks.toppings[0]} was selected`)

        await time(2000)
        console.log("serve the ice cream")

    }catch (error){
        console.log("cuslter left", error)
    }
    finally {
        console.log( "day ended shop and closed")
    }
}

kitchen();

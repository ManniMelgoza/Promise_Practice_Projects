const preHeatOver = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const preHeatOven = true;

            if (preHeatOven) {
                resolve("Preheat to 350 degrees")
            } else {
                reject("Oven Task FAILED")
            }
        }, 1000)

    })
};

const addSugarAndChocolate = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const sugarAndChocolate = true;

            if (sugarAndChocolate){
                resolve("Add sugar and chocolate to the bowl")
            } else {
                reject("Adding sugar and chocolate task FAILED")
            }
        }, 2000)
    })

};


const addFlowerAndSalt = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
         const flowerAndWater = true;

        if(flowerAndWater){
            resolve("Add flower and water to the bowl")
        } else {
            reject("Adding flower and water to the bowl task FAILED")
        }
       }, 3500)
    })

};

const bakeMixture = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

         const bakeCookies = false;

        if (bakeCookies) {
            resolve("Put the mixture in a small round speheres and plce in cooking sheet then place inside oven")
        } else {
            reject(" Cooking cookies task FAILED")
        }
       },2400)
    })
}


const bakeCookiesFunc = async () => {

    try {

        const takskOne = await preHeatOver();
    console.log(takskOne);

    const taskTwo = await addSugarAndChocolate();
    console.log(taskTwo);

    const taskThree = await addFlowerAndSalt();
    console.log(taskThree);

    const taskFour = await bakeMixture();
    console.log(taskFour);

    console.log("Enjoy Cookies")

    } catch (error) {
        console.log(error)
    }



};

bakeCookiesFunc()

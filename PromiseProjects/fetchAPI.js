// FETCH API fetch("URL", {options})

fetch('URL', {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    },
    // body: JSON.stringify({
    //     description: "iphone 9",
    //     prince: '100',
    //     rating: "9/10"
    // })
})
.then(response => response.json())
.then(response => console.log(response))
.catch(error => console.log(error))

// ADD ITME TO API POST REQEST

fetch('URL/add', {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "iphone 9",
        description: "iphone 9",
        prince: '100',
        rating: "9/10"
    })
})
.then(response => response.json())
.then(response => console.log(response))
.catch(error => console.log(error));


fetch('URL/1', {
    method: "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "iphone 9",
        description: "CHANGED to iphone 9",
        prince: '100',
        rating: "9/10"
    })
})
.then(response => response.json())
.then(response => console.log(response))
.catch(error => console.log(error));


fetch('URL/add', {
    method: "DELETE",
})
.then(response => response.json())
.then(response => console.log(response))
.catch(error => console.log(error));


const getAllProcutes = async () => {
    try {

        const response = await fetch("url");
        const json = await response.json();
        console.log(json);

    } catch (error) {
        console.log(error)
    }
};

getAllProcutes();

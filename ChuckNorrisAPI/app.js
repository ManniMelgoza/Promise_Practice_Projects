const loadJoke = async () => {
    try {
        // Make an HTTP request to the Chuck Norris API and wait for the response
        // The result (chuckNorrisFetch) is a Response object, NOT the actual data yet
        const chuckNorrisFetch = await fetch('https://api.chucknorris.io/jokes/random', {
            headers: {
                Accept: "application/json" // Tells the server we want JSON back
            }
        });

        // Convert the Response object into usable JavaScript data (parse JSON)
        // This returns a promise, so we await it
        const jokeData = await chuckNorrisFetch.json();

        // Access the "value" property from the returned JSON object
        // and insert it into the HTML element with id "loadingJoke"
        document.getElementById('loadingJoke').innerHTML = jokeData.value;

    } catch (error) {
        // If anything fails (network error, parsing error, etc.), log it
        console.log(error);
    }
};

// Add a click event listener to the button
// Every time the button is clicked, it calls loadJoke()
document.getElementById('loadJokeBtn').addEventListener("click", loadJoke);

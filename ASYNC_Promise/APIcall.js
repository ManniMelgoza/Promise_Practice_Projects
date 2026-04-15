// Fetch API (native in browser)

// traditiobal call tihe .then
fetch('url')
    .then(res => {
        // console.log(res)
        res.json(); //this is async
    })
    .then(data => {
        console.log(data)
    });


// Axios (external libary)

// using defer in the html file it will help download the axios libary ro use it in the .js file
axios.get('URL')
    .then(res => {
        console.log(res) //axios alrady parses the data dont need to use the JSON
    } )


// XMLHttpRequest (XHR) (Native in Browser)

const xhr = new XMLHttpRequest();
xhr.open('GET', 'URL')
xhr.send();
xhr.onload = () => {
    console.log(xhr.response)
};

// JQuery (external libary)
// You need to import JQUEYj as well
const $ = JQuery;

$.get("URL", data => {
    console.log(data) // jquery parses data
})

// navigator.sendBeaxon() (native in browswer)

// Sending analytic data to the server
navigator.sendBeacon("URL",
    JSON.stringify({
        timeOnPage: 25
    }));


// Angular HttpClinet (external library/framework)

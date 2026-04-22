const jokes = require("give-me-a-joke")
//console.dir(jokes)
var colors = require('colors');

jokes.getRandomDadJoke (function(joke) {
    //.rainbow is the color pakages
     console.log(joke.rainbow);
});
// Name:        app.js
// Description: simple node.js and express app

// Import the express module
var express = require('express'); // Hey, I need Express.js for my app".

// Initialize express by instantiating it and assign a variable 
// called 'app' to it
// This 'app' thing has a lot of useful methods for doing web stuff like routing HTTP requests, setting up middleware, and showing HTML views.
var app = express(); // starting up the Express app. 

// Root Route
// Setting up a handler for when someone tries to GET the homepage ('/') of the app. 
// So when someone's browser asks for the homepage, this function runs. It logs a message, sends back a 200 status (which is like a thumbs up), and then sends back some text.
app.get('/', function (req, res) {                                      // Define a route handler for the root URL ('/')
  console.log("in app.js.  The root route has been hit ...")            // Log a message when this route is accessed
  res.status(200)                                                       // Set the HTTP response status code to 200 (OK)
  res.send('Hello World - from my new Geog 576 node.js express app!');  // Send a response back to the client
});

app.get('/about', function (req, res) {                                  // Define a route handler for the '/about' URL
  console.log("in app.js.  The About route has been hit ...")            // Log a message when this route is accessed
  res.status(200)                                                        // Set the HTTP response status code to 200 (OK)
  res.send('About Page');                                                // Send a response back to the client
});

// App listens on Port 8000 for requests
// Like opening the doors of the app and saying "Alright, I'm ready for business on port 8000!". 
// The function that's passed in here runs once the app is ready to start taking requests. 
// If something goes wrong starting the server, it'll log an error message. If everything's good, it'll log a success message.
app.listen(8000, function (err) {                                       // Start the server and have it listen on port 8000
  if (err) console.log("Error starting server.  Msg: " + err)           // If there’s an error starting the server, log it
  console.log('Node.js and Express app listening on port 8000!');       // Log a message confirming the server is running
});


// http://34.195.136.243:8000

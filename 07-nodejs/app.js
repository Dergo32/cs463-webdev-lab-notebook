// Name: Derrick Tran
// Date: Nov 30, 2026

// simple exercise to demonstrate implementing server routes using nodejs
// This is actually how we get a form to send data to the server once we've built and styled everything
// NOTE: To actually run this server, you need to install all the required packages first.
// Do this with: npm install

// once you have Nodemon installed, run this with: nodemon app.js

// http module in nodejs to create a server that handles data
const http = require("http");
const static = require("node-static");
const querystring = require("node:querystring");

// set the port for the server as either env or 5002 if env is unspecified
const port = process.env.PORT || 5002;

// this specifies where the static webpage files for the server are
// here we are saying the files are in the exercise folder in the same directory
// as this js file.
const file = new static.Server("./exercise");

// a route defines what data is served to the user
// at a specific endpoint matching a condition

// configure what the server does when it is created
const server = http.createServer((req, res) => {
  // main route
  // loads when user first visits the page. We just serve them the welcome webpage.
  if (req.method === "GET" && req.url === "/") {
    file.serveFile("/welcome.html", 200, {}, req, res);
  }
  // form route - happens when the user sends GET request for the form
  else if (req.method === "GET" && req.url === "/form") {
    // give the form to the user
    file.serveFile("/form.html", 200, {}, req, res);
  }
  // form submission
  // the submit button activates the action attribute, which leads to this route
  else if (req.method === "POST" && req.url === "/formExerciseSubmit") {
    // variable to add all data to from the packets sent by the user
    let body = "";

    // for every chunk of data in the request, save it
    // the on method binds an event (a function) to an object
    req.on("data", (chunk) => {
      body += chunk;
    });

    // this function runs when all the data in the request is received
    req.on("end", () => {
      // data is sent as part of a URL that looks like this:
      // nameInput=caterina&emailInput=caterina@example.com
      // to actually do stuff with it, we need to parse it

      // parse the data into an object containing key value pairs
      const userdata = querystring.parse(body);

      // This is an example of Destructuring.
      // we are taking the original names of the variables (from form.html) and renaming them to name and email
      const { nameInput: name, emailInput: email } = userdata;

      // NOTE: a real website server would probably serve a properly pre-made DOM
      // with fields filled with the information, but that's beyond the scope of this exercise

      // don't forget to start the server response with an http header
      res.writeHead(200, { "Content-Type": "text/html" });

      // This is a very basic html page shown once the user clicks submit
      res.write(`<p>Thank you for submitting your information: </p>`);
      res.write(`<p>Name: ${name}</p>`);
      res.write(`<p>Email: ${email}</p>`);
      res.end();
    });
  }
});

// don't forget to actually start the server
server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

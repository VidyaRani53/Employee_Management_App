const express= require('express');
const app=express();  //we create an instance of express,initialize this expressinto app variable
const bodyParser = require('body-parser'); //we require body-parser to parse the request body
const cors = require('cors');
require('dotenv').config(); //we require dotenv to use(it will take and process the) environment variables
const PORT = process.env.PORT || 8080; //we set the port to 8080 or the value from the environment variable PORT
require('./Models/db'); //we require the database connection file to connect to the database
app.use(cors());
const EmployeeRouter = require('./Routes/EmployeeRoutes'); //we require the employee routes file to handle employee related routes
//app.use(bodyParser.json()); //we use body-parser to parse the request body as JSON
app.use(express.json()); //we use express.json() to parse the request body as JSON
app.get('/', (req, res) => { //we create a route for the root path
    res.send('employee management server is running'); //we send a response when the root path is accessed
}); //we close the route
app.use('/api/employees', EmployeeRouter); //we use the employee router for all employee related routes
app.listen(PORT, () => { 
    console.log(`Server is running on port ${PORT}`); //we log the port to the console
})
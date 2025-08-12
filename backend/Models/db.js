const mongoose = require('mongoose');
require('dotenv').config();
const mongo_url = process.env.MONGODB_URI;

mongoose.connect(mongo_url,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
        console.log('MongoDB Connected successfully...')
    }).catch((err) => {
        console.log('Error while MongoDB connecting ...', err);
    })
require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');

const dburi = process.env.DBURI;
const port = process.env.PORT || 3000;

// db connection
mongoose.connect(dburi)
    .then(() => {
        console.log('DB Connected');
        app.listen(port, function(){
        console.log(`Listening on port: ${port}`)
    });
}).catch(err => console.log('DB Connection Error: ', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(require('path').join(__dirname, 'public')));

//ROUTES
app.use('/products', require('./routes/products'));
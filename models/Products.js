const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true, 'Product name is required']
    },
    category:{
        type:String,
        required:[true, 'Product category is required']
    },
    price: {
        type: Number,
        required:[true, 'Product price is required']
    },
    
    serial: {
        type: String,
        required:[true, 'Product identifier is required'],
        unique: true
    },
     photo:{
        type: String,
        required:[true, 'Product photo is required']
    },
    description: {
        type: String,
        required:[true, 'Product description is required']
    },
    location: {
        type: String,
        required:[true, 'Product location is required']
    },
    
   
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const Product = mongoose.model('product', productSchema);
module.exports = Product;
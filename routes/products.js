const router = require('express').Router();
const Product = require('../models/Products');
const {customAlphabet} = require('nanoid');

router.get('/', async(req, res)=>{
    const products = await Product.find({});
    if(!products || products.length === 0){
        return res.status(404).json({message: 'No products found'});
    }else{
return res.status(200).json({Products:products});
    }
});

// add a product to the database

router.post('/add', async(req, res)=>{
    try {

        const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
        const nanoid = customAlphabet(alphabet, 18);
        const serialId = nanoid();
        const {name, category, price, photo, description, location} = req.body;

       let existingSerial = await Product.findOne({serial: serialId});

       while(existingSerial){
        serialId = nanoid();
        existingSerial = await Product.findOne({serial: serialId});
       }

        const newProduct = await Product.create({
            name,
            category,
            price,
            serial: serialId,
            photo,
            description,
            location
        });
        res.status(201).json({message: 'Product added successfully', Product:newProduct});
    } catch (error) {
        res.status(500).json({Error:error.message})
    }
});

// access a product by id
router.get('/:serial', async(req, res)=>{
    try {
        const serial = req.params.serial;
        const product = await Product.findOne({serial});
        if(!product){
            return res.status(404).json({message: 'Product not found'});
        }
        res.status(200).json({Product:product});
    } catch (error) {
        res.status(500).json({Error:error.message})
    }
});

// update product
router.put("/:id", async(req, res)=>{
    try {
        const id = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(id,req.body, {new:true});
        if(!updatedProduct){
            return res.status(404).json({message: 'Product not found'});
        }else{
            return res.status(200).json({message: 'Product updated successfully', Product:updatedProduct});
        }
    } catch (error) {
        return res.status(500).json({Error:error.message});
    }
});

// delete item
router.delete("/:id", async(req, res)=>{
    try {
        const id = req.params.id;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if(!deletedProduct){
            return res.status(404).json({message: 'Product not found'});
        }else{
            return res.status(200).json({message: 'Product deleted successfully'});
        }
    } catch (error) {
        return res.status(500).json({Error:error.message});
    }
});

module.exports = router;
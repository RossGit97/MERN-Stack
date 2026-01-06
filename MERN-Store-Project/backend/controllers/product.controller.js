import mongoose from "mongoose";
import Product from "../models/product.model.js";

export const getProducts = async (req, res)=> {
    try {
        const products = await Product.find({});
        res.status(200).json({success: true, data: products}); 
    } catch (error) {
        console.log("Error fetching products:", error.message);
        res.status(500).json({success: false, message: "Server error"});
    }
};

export const postProduct = async (req, res) =>{
    // use spread operator to specifically omit passing an id
    const { _id, ...productData } = req.body; //this is the data that the user intends to save to DB

    if(!productData.name || !productData.price || !productData.image){
        return res.status(400).json({success: false, message:"Provide all the data"})
    }

    const newProduct = new Product(productData);

    try {
        await newProduct.save();
        res.status(201).json({success: true, data: newProduct});
    } catch (error) {
        console.error("Error in creating product: ", error.message);
        res.status(500).json({success: false, message:"Server error"});
    }
};

export const putProduct = async (req,res)=>{
    const {id} = req.params;
    const product = req.body;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({ success: false, message: "Invalid product ID"});
    }
    try {
        const updatedProduct = await Product.findByIdAndUpdate(id, product, {new:true}); 
        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }
        res.status(200).json({success: true, data: updatedProduct});
    } catch (error) {
        console.error("Error in updating product:", error);
        res.status(500).json({success:false, message: "Server error."})
    }
};

export const deleteProduct = async (req,res) =>{
    const {id} = req.params;

    try {
        const deletedProduct = await Product.findByIdAndDelete(id);
        res.status(200).json({success:true, message:"Product deleted"});
        if (!deletedProduct){
            return res.status(404).json({ success: false, message: "Product not found." });
        }
        res.status(200).json({ success: true, message: "Product deleted successfully." });
    } catch (error) {
        console.error("Error in deleting product:", error);

        if (error.name === 'CastError') {
            return res.status(400).json({ success: false, message: "Invalid product ID format." });
        }

        res.status(500).json({ success: false, message: "Server error: Could not delete the product." });
    
    }
};
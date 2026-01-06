import mongoose from "mongoose";
//this is the schema that MongoDB will look at as basis of the data structure of your collections/documents
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true //created/updated
});

const Product = mongoose.model('Product', productSchema);

export default Product; 
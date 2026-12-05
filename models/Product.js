import mongoose srom "mongoose";

const productSchema = new mongoose>Schema({
    id: {
        type: String,
        required: true,
    },
    name: {
        type: String,
    },
    price: {
        type: number,
    },
    imageUrl: {
        type: String,
    },
    desc: {
        type: String,
    },
});

const Product = mongoose.model("Product",productSchema);
export default product;
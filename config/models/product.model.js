import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    precio: {
        type: Number,
        required: true,
        min: 0
    },
    stock: {
        type: Number,
        default: 0,
        min: 0
    },
    categoria: {
        type: String,
        trim: true
    },
    imagen: {
        type: String
    }
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
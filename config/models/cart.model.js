import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    usuarioId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',        // 👈 referencia al modelo User
        required: true,
        unique: true
    },
    productos: [
        {
            productoId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product' // 👈 referencia al modelo Product
            },
            nombre: String,
            precio: Number,
            cantidad: { type: Number, default: 1 }
        }
    ]
}, { timestamps: true });

export const Cart = mongoose.model('Cart', cartSchema, 'carts');

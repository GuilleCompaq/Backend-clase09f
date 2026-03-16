import { Router } from "express";
import { Cart } from "../config/models/cart.model.js";
import { Product } from "../config/models/product.model.js";

const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({ title: 'Bienvenidos' });
});

// GET Carrito datos del usuario y producto
router.get('/cart/:usuarioId', async (req, res) => {
    const { usuarioId } = req.params;
    try {
        const carrito = await Cart.findOne({ usuarioId })
            .populate('usuarioId','name email')       // 👈 trae nombre y email del user
            .populate('productos.productoId', 'nombre precio stock'); // 👈 trae datos del product

        if (!carrito) {
            return res.json({ usuarioId, productos: [], total: 0 });
        }

        const total = carrito.productos.reduce(
            (acc, item) => acc + (item.precio * item.cantidad), 0
        );

        res.status(200).json({
            usuario: carrito.usuarioId,
            productos: carrito.productos,
            total: total.toFixed(2),
            ultimaActualizacion: carrito.updatedAt
        });
    } catch (error) {
        console.error("Error al obtener el carrito:", error);
        res.status(500).json({ mensaje: "Error al recuperar los datos" });
    }
});

// POST agregar producto al carrito
router.post('/cart/add', async (req, res) => {
    const { usuarioId, productoId, cantidad } = req.body;
    try {
        // Verificamos que el producto exista
        const producto = await Product.findById(productoId);
        if (!producto) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }

        let carrito = await Cart.findOne({ usuarioId });

        if (carrito) {
            const index = carrito.productos.findIndex(
                p => p.productoId.toString() === productoId
            );
            if (index > -1) {
                carrito.productos[index].cantidad += cantidad;
            } else {
                carrito.productos.push({
                    productoId: producto._id,
                    nombre: producto.nombre,
                    precio: producto.precio,
                    cantidad
                });
            }
            await carrito.save();
        } else {
            const nuevoCarrito = new Cart({
                usuarioId,
                productos: [{
                    productoId: producto._id,
                    nombre: producto.nombre,
                    precio: producto.precio,
                    cantidad
                }]
            });
            await nuevoCarrito.save();
        }

        res.status(200).json({ mensaje: "Carrito actualizado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error });
    }
});

// PUT actualizar cantidad de un producto
router.put('/cart/update', async (req, res) => {
    const { usuarioId, productoId, nuevaCantidad } = req.body;
    try {
        const carrito = await Cart.findOne({ usuarioId });
        if (!carrito) {
            return res.status(404).json({ mensaje: "Carrito no encontrado" });
        }

        const index = carrito.productos.findIndex(
            p => p.productoId.toString() === productoId
        );

        if (index > -1) {
            if (nuevaCantidad <= 0) {
                carrito.productos.splice(index, 1);
            } else {
                carrito.productos[index].cantidad = nuevaCantidad;
            }
            await carrito.save();
            res.status(200).json({ mensaje: "Cantidad actualizada", carrito });
        } else {
            res.status(404).json({ mensaje: "Producto no encontrado en el carrito" });
        }
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar", error });
    }
});

// DELETE vaciar el carrito
router.delete('/cart/clear/:usuarioId', async (req, res) => {
    const { usuarioId } = req.params;
    try {
        const carritoVacio = await Cart.findOneAndUpdate(
            { usuarioId },
            { $set: { productos: [] } },
            { new: true }
        );
        res.status(200).json({ mensaje: "Carrito vaciado", carrito: carritoVacio });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al vaciar el carrito", error });
    }
});

export default router;
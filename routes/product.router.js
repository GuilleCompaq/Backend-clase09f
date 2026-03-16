import { Router } from "express";
import { Product } from "../config/models/product.model.js";

const router = Router();

// GET todos los productos
router.get('/', async (req, res) => {
    try {
        const productos = await Product.find();
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener productos", error });
    }
});

// GET producto por ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const producto = await Product.findById(id);
        if (!producto) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener el producto", error });
    }
});

// POST crear producto
router.post('/', async (req, res) => {
    const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
    try {
        const nuevoProducto = new Product({ nombre, descripcion, precio, stock, categoria, imagen });
        await nuevoProducto.save();
        res.status(201).json({ mensaje: "Producto creado", producto: nuevoProducto });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al crear el producto", error });
    }
});

// PUT actualizar producto
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
    try {
        const productoActualizado = await Product.findByIdAndUpdate(
            id,
            { nombre, descripcion, precio, stock, categoria, imagen },
            { new: true, runValidators: true }
        );
        if (!productoActualizado) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.status(200).json({ mensaje: "Producto actualizado", producto: productoActualizado });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar el producto", error });
    }
});

// DELETE eliminar producto
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const productoEliminado = await Product.findByIdAndDelete(id);
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.status(200).json({ mensaje: "Producto eliminado", producto: productoEliminado });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al eliminar el producto", error });
    }
});

export default router;
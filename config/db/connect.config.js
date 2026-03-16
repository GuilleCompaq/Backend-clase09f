import mongoose from 'mongoose';

export const connectMongoDB = async () => {
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/Coder76800');
        console.log ("conexion exitosa a mongodb!!✔")

    } catch (err) {
        console.error ("Error al conectar MongoDB", err);
        process.exit (1);
    }
} 
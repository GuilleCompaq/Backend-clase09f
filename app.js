import express from 'express';
import homeRouter from './routes/home.router.js';
import userRouter from './routes/user.router.js';
import productRouter from './routes/product.router.js';
import { connectMongoDB } from './config/db/connect.config.js';

const app = express();
const PORT = 4000;

app.use(express.json());

connectMongoDB();

app.use('/', homeRouter);
app.use('/users', userRouter);
app.use('/products', productRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});







app.use ((req, res)=>{
    res.status(404).json({title:'Pagina NO Encontrada!😢'})
})


/**const startServer = async ()=> {
await connectMongoDB();
app.listen (PORT, () => console.log (`Servidor corriendo puerto ${PORT}`));
}
startServer ();*/
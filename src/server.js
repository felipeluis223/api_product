import express from "express";
import dotenv from "dotenv";
import productsRouter from "./routes/products.js";

// Settings:
dotenv.config();
const app = express();
const PORT = process.env.PORT;
app.use(express.json());

app.get("/health", (req, res)=>res.json({ok: true}));
app.use("/products", productsRouter);

app.listen(PORT, ()=>{
    console.log(`Serviço executado na porta ${PORT}`);
});

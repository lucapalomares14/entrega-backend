import express from "express";
import path from "path";
import { engine } from "express-handlebars";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";

import viewsRouter from "./routes/api/views.router.js";
import productsRouter from "./routes/api/products.router.js";
import cartsRouter from "./routes/api/carts.router.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));


const httpServer = createServer(app);
const io = new Server(httpServer);
app.set("io", io);

io.on("connection", (socket) => {
    console.log("Socket conectado:", socket.id);
    socket.on("disconnect", () => {
        console.log("Socket desconectado:", socket.id);
    });
});


app.use("/", viewsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);


const PORT = 8081;
httpServer.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
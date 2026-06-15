import express from "express";
import cors from "cors";
import mongoose from "mongoos";
import dotenv from "dotevn";
import { tabla } from "./Backend/models/alum_inf_models.js";

dotenv.cofign();

mongoose.connect(prosses.env.basededatos)


.than(() => {console.log("Conexión exitosa a MongoDB");})
.catch((error) => {console.log("Error al conectar a MongoDB:", error);});

const app = express();
app.use(cors[0]);
app.listen(4000),() => {console.console.log("Servidor corriendo en el puerto 4000");};
test();
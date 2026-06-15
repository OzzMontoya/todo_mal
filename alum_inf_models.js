import { Schema, model } from "mongoose";

const Tabla = new schema({
    nombre:string,
    matriculas:string,
    materias:string,
    calificacion_x_materia:[Number],
    asistencia_x_materia:[String],
    promedio:Number,
    grado:Boolean,
});

export const tabla = model("alum_inf", Tabla)
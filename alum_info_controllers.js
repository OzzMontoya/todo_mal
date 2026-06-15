export {tabla} from '../models/alum_info_models.js';

tabla.realese(
    
    {
    nombre:"Alan ",
    matriculas:"1",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[4.5,7, 8],
    asistencia_x_materia:["95%","90%","92%"],
    promedio: (4.5 + 7 + 8) / 3,
    grado:"5to grado"},
    
    {
    nombre:"Maria ",
    matriculas:"2",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[9.2,8.8, 9.0],
    asistencia_x_materia:["90%","85%","88%"],
    promedio: (9.2 + 8.8 + 9.0) / 3,
    grado:"5to grado"},
    
    {
    
    nombre:"Carlos ",
    matriculas:"3",
    materias:"Ingles, ML, vison por computadora",
    calificacion_y_materia:[10,8.2, 8.0],
    asistencia_x_materia:["85%","80%","82%"],
    promedio: (10 + 8.2 + 8.0) / 3,
    grado:"5to grado"},
    {
    
    nombre:"Mayte ",
    matriculas:"4",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[8.8,9.1, 8.9],
    asistencia_x_materia:["92%","88%","90%"],
    promedio: (8.8 + 9.1 + 8.9) / 3,
    grado:"5to grado"
},
{
    nombre:"Leonardo ",
    matriculas:"5",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[8.0,8.5, 8.2],
    asistencia_x_materia:["88%","82%","85%"],
    promedio: (8.0 + 8.5 + 8.2) / 3,
    grado:"5to grado"},
    {
    nombre:"Alejandro ",
    matriculas:"6",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:["9.5,9.0, 9.3"],
    asistencia_x_materia:["95%","90%","92%"],
    promedio: (9.5 + 9.0 + 9.3) / 3,
    grado:"5to grado"},
    {
    nombre:"oliver tree ",
    matriculas:"7",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[4.5,5.0, 7.8],
    asistencia_x_materia:["80%","75%","78%"],
    promedio: (4.5 + 5.0 + 7.8) / 3,
    grado:"5to grado"},
    {
    nombre:"Valentin ",
    matriculas:"8",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[9.0,8.5, 8.7],
    asistencia_x_materia:["90%","85%","88%"],
    promedio: (9.0 + 8.5 + 8.7) / 3,
    grado:"5to grado"},
    {
    nombre:"Gaspi ",
    matricula:"9",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[8.2,7.8, 8.0],
    asistencia_x_materia:["85%","80%","82%"],
    promedio: (8.2 + 7.8 + 8.0) / 3,
    grado:"5to grado"},
    {
    nombre:"Michael Jackson ",
    matriculas:"10",
    materias:"Ingles, ML, vison por computadora",
    calificacion_x_materia:[9.8,9.5, 9.7],
    asistencia_x_materia:["95%","90%","92%"],
    promedio: (9.8 + 9.5 + 9.7) / 3,
    grado:"5to grado"
}

);

export const test = () => (console.log)("llamdo a la funcion test");
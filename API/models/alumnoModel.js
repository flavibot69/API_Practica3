const conexion = require("../config/db");

//consulta
function obtenerAlumnos(callback){
    const sql = "SELECT * FROM alumnos";
    conexion.query(sql, callback);
}

//insertar
function agregarAlumno(nombre, callback){
    const sql = "INSERT INTO alumnos (nombre) VALUES (?)";
    conexion.query(sql, nombre, callback);
}

module.exports = {
    obtenerAlumnos,
    agregarAlumno
};
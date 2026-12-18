const db = require('./db');

exports.obtenerTodas = async () => {
  const [filas] = await db.query(
    `SELECT id, nombre, ciudad,
            DATE_FORMAT(nacimiento, '%Y-%m-%d') AS nacimiento,
            sexo, correo, salario, profesion
     FROM personas ORDER BY id DESC`
  );
  return filas;
};

exports.crear = async (d) => {
  await db.query(
    `INSERT INTO personas (nombre, ciudad, nacimiento, sexo, correo, salario, profesion)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      d.nombre,
      d.ciudad || null,
      d.nacimiento || null,
      d.sexo || null,
      d.correo || null,
      d.salario || null,
      d.profesion || null
    ]
  );
};

exports.eliminar = async (id) => {
  await db.query('DELETE FROM personas WHERE id = ?', [id]);
};
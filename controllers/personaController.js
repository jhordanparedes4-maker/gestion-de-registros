const Persona = require('../models/persona');

exports.listar = async (req, res) => {
  try {
    const personas = await Persona.obtenerTodas();
    res.render('index', { personas, error: null });
  } catch (err) {
    console.error(err);
    res.render('index', { personas: [], error: 'Error: ' + err.message });
  }
};

exports.crear = async (req, res) => {
  try {
    await Persona.crear(req.body);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al guardar: ' + err.message);
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Persona.eliminar(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al eliminar: ' + err.message);
  }
};
const axios = require('axios');

const getWeather = async (req, res) => {
  const cuidad = req.query.cuidad;

  if (!cuidad) {
    return res.status(400).json({ error: "Debes enviar la ciudad en la URL" });
  }

  try {
    const response = await axios.get(
      `http://api.weatherapi.com/v1/current.json?key=f722fb034a15414885e202411252611&q=${cuidad}`
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo clima" });
  }
};

module.exports = { getWeather };

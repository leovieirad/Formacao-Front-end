const Memory = require("../models/Memory");

const createMemory = async (req, res) => {
  try {
    const { title, description } = req.body;

    const src = `images/${req.file.filename}`;

    if (!title || !description || !src) {
      return res
        .status(400)
        .json({ msg: "Por favor, preencha todos os campos!" });
    }

    const newMemory = new Memory({
      title,
      description,
      src,
    });

    await newMemory.save();

    res.json({ msg: "Memória criada com sucesso!", newMemory });
  } catch (error) {
    res.status(500).send("Ocorreu um erro!");
  }
};

module.exports = {
  createMemory,
};

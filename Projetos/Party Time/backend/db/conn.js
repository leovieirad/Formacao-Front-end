const mongoose = require("mongoose");
require("dotenv").config();

async function main() {
  try {
    mongoose.set("strictQuery", true);

    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("A variável de ambiente MONGODB_URI não foi configurada.");
    }

    await mongoose.connect(mongoUri);

    console.log("Conexão com o banco de dados realizada com sucesso!");
  } catch (error) {
    console.log(`Erro: ${error}`);
  }
}

module.exports = main;

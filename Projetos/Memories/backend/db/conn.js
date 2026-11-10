const mongoose = require("mongoose");

require("dotenv").config();

mongoose.set("strictQuery", true);

async function main() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "A variável de ambiente MONGODB_URI não foi definida. Verifique o arquivo .env."
    );
  }

  await mongoose.connect(mongoUri);

  console.log("Conectado ao MongoDB");
}

main().catch((err) => console.log(err));

module.exports = main;

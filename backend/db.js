const mongoose = require("mongoose");

const connectDatabase = () => {
  const dbUri = process.env.DB_URI;

  if (!dbUri) {
    throw new Error(
      "Missing database URI. Please set DB_URI in config/config.env or environment variables."
    );
  }

  mongoose
    .connect(dbUri, {})
    .then((con) => {
      console.log(
        `MongoDB Database connected with HOST:${con.connection.host}`
      );
    });
};
module.exports = connectDatabase;

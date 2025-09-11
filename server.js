require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/database");

const PORT = process.env.PORT || 3000;

connectDB();
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

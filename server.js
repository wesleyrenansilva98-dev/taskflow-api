import "dotenv/config";
import app from "./src/config/app.js";

const PORT = process.env.PORT || 6754;

app.listen(PORT, () => {
  console.log("Server Running")
});
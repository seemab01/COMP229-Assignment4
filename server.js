import mongoose from "mongoose";
import config from "./server/config/config.js";
import app from "./server/express.js";
import seed from "./server/seed.js";

mongoose.Promise = global.Promise;
mongoose
  .connect(config.mongoUri)
  .then(async () => {
    console.log("Connected to the Portfolio database!");
    await seed();
  })
  .catch((err) => console.error("Database connection error:", err.message));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

app.listen(config.port, () =>
  console.log(`Server running at http://localhost:${config.port}/`)
);

export default app;

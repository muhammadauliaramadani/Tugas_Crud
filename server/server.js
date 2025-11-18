const express = require("express");
const { sequelize } = require("./models");
const app = express();
const PORT = 3000;
const cors = require("cors");
const UserRoutes = require("./routes/userroutes");
const PostRoutes = require("./routes/postroutes");

app.use(cors());
app.use(express.json());
app.use("/users", UserRoutes);
app.use("/posts", PostRoutes);

sequelize
  .sync()
  .then(() => {
    console.log("Database connected");
  })
  .catch((error) => {
    console.log(error);
  });

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

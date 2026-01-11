require("dotenv").config();
const express = require("express");
const app = express();

const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("Hello subham");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});

require('dotenv').config()
const express = require("express");
const app = express();
const port = 4000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => {
  res.send("shravani");
});

app.get("/login", (req, res) => {
  res.send("budhujhdf");
});

app.listen(process.env.PORT, () => {
  console.log(`nbkjfvbhv ${port}`)
})
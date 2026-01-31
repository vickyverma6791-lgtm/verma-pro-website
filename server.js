const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

const Inquiry = require("./models/Inquiry");

app.get("/", (req, res) => res.render("index"));

app.post("/inquiry", async (req, res) => {
  const { name, phone, product } = req.body;
  await Inquiry.create({ name, phone, product });
  res.send("Inquiry Sent Successfully!");
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));

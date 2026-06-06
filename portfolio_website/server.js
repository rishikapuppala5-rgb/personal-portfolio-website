const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    technologies: String
});

const Project = mongoose.model("Project", projectSchema);

app.get("/projects", async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
});

app.post("/projects", async (req, res) => {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
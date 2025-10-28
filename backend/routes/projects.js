// const express = require("express")
// const router = express.Router()
// const Project = require("../models/Project")

// // GET all projects
// router.get("/", async (req, res) => {
//   try {
//     const projects = await Project.find().sort({ updatedAt: -1 })
//     res.json(projects)
//   } catch (error) {
//     res.status(500).json({ message: error.message })
//   }
// })

// // GET single project
// router.get("/:id", async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id)
//     if (!project) return res.status(404).json({ message: "Project not found" })
//     res.json(project)
//   } catch (error) {
//     res.status(500).json({ message: error.message })
//   }
// })

// // CREATE project
// router.post("/", async (req, res) => {
//   const project = new Project({
//     name: req.body.name || "Untitled Project",
//     description: req.body.description || "",
//     files: req.body.files || {
//       "App.jsx": `export default function App() {
//   return (
//     <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
//       <h1>Welcome to CipherStudio</h1>
//       <p>Edit the code and see the preview update in real-time!</p>
//     </div>
//   )
// }`,
//     },
//   })

//   try {
//     const newProject = await project.save()
//     res.status(201).json(newProject)
//   } catch (error) {
//     res.status(400).json({ message: error.message })
//   }
// })

// // UPDATE project
// router.put("/:id", async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id)
//     if (!project) return res.status(404).json({ message: "Project not found" })

//     if (req.body.name) project.name = req.body.name
//     if (req.body.description) project.description = req.body.description
//     if (req.body.files) project.files = req.body.files
//     project.updatedAt = Date.now()

//     const updatedProject = await project.save()
//     res.json(updatedProject)
//   } catch (error) {
//     res.status(400).json({ message: error.message })
//   }
// })

// // DELETE project
// router.delete("/:id", async (req, res) => {
//   try {
//     const project = await Project.findByIdAndDelete(req.params.id)
//     if (!project) return res.status(404).json({ message: "Project not found" })
//     res.json({ message: "Project deleted" })
//   } catch (error) {
//     res.status(500).json({ message: error.message })
//   }
// })

// module.exports = router

const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// 🧩 Debug log to see what is coming in every POST request
router.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.originalUrl}`);
  if (req.method === "POST" || req.method === "PUT") {
    console.log("📦 Request body:", req.body);
  }
  next();
});

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ updatedAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error("❌ Error fetching projects:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET single project
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) {
    console.error("❌ Error fetching single project:", error);
    res.status(500).json({ message: error.message });
  }
});

// CREATE project
router.post("/", async (req, res) => {
  try {
    if (!req.body || !req.body.name) {
      return res.status(400).json({ message: "Invalid project data" });
    }

    const project = new Project({
      name: req.body.name || "Untitled Project",
      description: req.body.description || "",
      files: req.body.files || {
        "App.jsx": `export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Welcome to CipherStudio</h1>
      <p>Edit the code and see the preview update in real-time!</p>
    </div>
  )
}`,
      },
    });

    const newProject = await project.save();
    console.log("✅ Project created successfully:", newProject._id);
    res.status(201).json(newProject);
  } catch (error) {
    console.error("❌ Error creating project:", error);
    res.status(400).json({ message: error.message });
  }
});

// UPDATE project
router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (req.body.name) project.name = req.body.name;
    if (req.body.description) project.description = req.body.description;
    if (req.body.files) project.files = req.body.files;
    project.updatedAt = Date.now();

    const updatedProject = await project.save();
    console.log("✅ Project updated:", updatedProject._id);
    res.json(updatedProject);
  } catch (error) {
    console.error("❌ Error updating project:", error);
    res.status(400).json({ message: error.message });
  }
});

// DELETE project
router.delete("/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    console.log("🗑️ Project deleted:", project._id);
    res.json({ message: "Project deleted" });
  } catch (error) {
    console.error("❌ Error deleting project:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

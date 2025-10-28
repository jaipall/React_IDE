"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import FileManager from "./components/FileManager";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import ProjectManager from "./components/ProjectManager";
import { api } from "./services/api";

export default function App() {
  const [selectedFile, setSelectedFile] = useState("App.jsx");
  const [files, setFiles] = useState({});
  const [currentProject, setCurrentProject] = useState(null);
  const [showProjectManager, setShowProjectManager] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await api.getProjects();
      setProjects(data);
      if (data.length > 0) {
        setCurrentProject(data[0]);
        setFiles(data[0].files || {});
      } else {
        const newProject = await api.createProject({
          name: "My First Project",
          description: "Welcome to CipherStudio",
          files: {
            "App.jsx": `export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Welcome to CipherStudio</h1>
      <p>Edit the code and see the preview update in real-time!</p>
      <button style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '4px', border: 'none', background: '#00C6FF', color: '#0f172a', fontWeight: 'bold' }}>
        Click Me
      </button>
    </div>
  )
}`,
          },
        });
        setCurrentProject(newProject);
        setFiles(newProject.files || {});
        setProjects([newProject]);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error loading projects:", error);
      setIsLoading(false);
    }
  };

  const handleCodeChange = async (newCode) => {
    const updatedFiles = {
      ...files,
      [selectedFile]: newCode,
    };
    setFiles(updatedFiles);

    if (currentProject) {
      try {
        const updated = await api.updateProject(currentProject._id, {
          files: updatedFiles,
        });
        setCurrentProject(updated);
      } catch (error) {
        console.error("Error saving code:", error);
      }
    }
  };

  const handleAddFile = async (filename, content) => {
    const updatedFiles = {
      ...files,
      [filename]: content,
    };
    setFiles(updatedFiles);

    if (currentProject) {
      try {
        const updated = await api.updateProject(currentProject._id, {
          files: updatedFiles,
        });
        setCurrentProject(updated);
      } catch (error) {
        console.error("Error adding file:", error);
      }
    }
  };

  const handleDeleteFile = async (filename) => {
    const updatedFiles = { ...files };
    delete updatedFiles[filename];
    setFiles(updatedFiles);

    if (currentProject) {
      try {
        const updated = await api.updateProject(currentProject._id, {
          files: updatedFiles,
        });
        setCurrentProject(updated);
      } catch (error) {
        console.error("Error deleting file:", error);
      }
    }

    if (selectedFile === filename) {
      const remainingFiles = Object.keys(updatedFiles);
      setSelectedFile(remainingFiles[0] || "App.jsx");
    }
  };

  const handleRenameFile = async (oldName, newName) => {
    const updatedFiles = { ...files };
    updatedFiles[newName] = updatedFiles[oldName];
    delete updatedFiles[oldName];
    setFiles(updatedFiles);

    if (currentProject) {
      try {
        const updated = await api.updateProject(currentProject._id, {
          files: updatedFiles,
        });
        setCurrentProject(updated);
      } catch (error) {
        console.error("Error renaming file:", error);
      }
    }

    if (selectedFile === oldName) {
      setSelectedFile(newName);
    }
  };

  const handleProjectSelect = (project) => {
    setCurrentProject(project);
    setFiles(project.files || {});
    setSelectedFile("App.jsx");
  };

  const handleDeleteProject = async (projectId) => {
    try {
      await api.deleteProject(projectId);
      const updatedProjects = projects.filter((p) => p._id !== projectId);
      setProjects(updatedProjects);
      if (currentProject?._id === projectId) {
        if (updatedProjects.length > 0) {
          handleProjectSelect(updatedProjects[0]);
        } else {
          setCurrentProject(null);
          setFiles({});
        }
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0f172a]">
        <div className="text-[#e2e8f0]">Loading CipherStudio...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#0f172a] text-[#e2e8f0]">
      <Header
        onOpenProjects={() => setShowProjectManager(true)}
        currentProject={currentProject?.name}
      />
      <div className="flex flex-1 overflow-hidden">
        <FileManager
          files={files}
          selectedFile={selectedFile}
          onSelectFile={setSelectedFile}
          onAddFile={handleAddFile}
          onDeleteFile={handleDeleteFile}
          onRenameFile={handleRenameFile}
        />
        <div className="flex flex-1 gap-0">
          <Editor
            selectedFile={selectedFile}
            code={files[selectedFile] || ""}
            onCodeChange={handleCodeChange}
          />
          <Preview code={files["App.jsx"] || ""} />
        </div>
      </div>

      <ProjectManager
        isOpen={showProjectManager}
        onClose={() => setShowProjectManager(false)}
        projects={projects}
        onProjectSelect={handleProjectSelect}
        onDeleteProject={handleDeleteProject}
        currentProjectId={currentProject?._id}
      />
    </div>
  );
}

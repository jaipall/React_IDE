"use client";

import { X, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import { api } from "../services/api";

export default function ProjectManager({
  isOpen,
  onClose,
  projects,
  onProjectSelect,
  onDeleteProject,
  currentProjectId,
}) {
  const [newProjectName, setNewProjectName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return;

    try {
      setIsCreating(true);
      const newProject = await api.createProject({
        name: newProjectName,
        description: "",
        files: {
          "App.jsx": `export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>${newProjectName}</h1>
      <p>Start coding!</p>
    </div>
  )
}`,
        },
      });
      onProjectSelect(newProject);
      setNewProjectName("");
    } catch (error) {
      console.error("Error creating project:", error);
    } finally {
      setIsCreating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1e293b] rounded-lg w-96 max-h-96 flex flex-col border border-[#334155]">
        <div className="flex items-center justify-between p-4 border-b border-[#334155]">
          <h2 className="text-lg font-bold">Projects</h2>
          <button onClick={onClose} className="p-1 hover:bg-[#334155] rounded">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {projects.map((project) => (
            <div
              key={project._id}
              className={`p-3 rounded border cursor-pointer transition ${
                currentProjectId === project._id
                  ? "bg-[#334155] border-[#00C6FF]"
                  : "bg-[#0f172a] border-[#334155] hover:border-[#475569]"
              }`}
              onClick={() => {
                onProjectSelect(project);
                onClose();
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{project.name}</p>
                  <p className="text-xs text-[#94a3b8]">
                    {Object.keys(project.files || {}).length} files
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteProject(project._id);
                  }}
                  className="p-1 hover:bg-red-900 rounded transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-[#334155]">
          <div className="flex gap-2">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateProject();
              }}
              placeholder="New project name..."
              className="flex-1 bg-[#0f172a] border border-[#334155] rounded px-3 py-2 text-sm focus:outline-none focus:border-[#00C6FF]"
            />
            <button
              onClick={handleCreateProject}
              disabled={isCreating || !newProjectName.trim()}
              className="px-3 py-2 bg-[#00C6FF] text-[#0f172a] rounded font-medium hover:bg-[#00b8e6] transition disabled:opacity-50 text-sm"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

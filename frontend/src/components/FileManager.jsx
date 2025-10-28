"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Plus, Trash2, Edit2 } from "lucide-react";

export default function FileManager({
  files,
  selectedFile,
  onSelectFile,
  onAddFile,
  onDeleteFile,
  onRenameFile,
}) {
  const [expandedFolders, setExpandedFolders] = useState({
    src: true,
    public: true,
  });
  const [renamingFile, setRenamingFile] = useState(null);
  const [newFileName, setNewFileName] = useState("");

  const fileList = Object.keys(files);
  const srcFiles = fileList.filter((f) => !f.includes("/"));
  const publicFiles = fileList.filter((f) => f.includes("/"));

  const toggleFolder = (folder) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folder]: !prev[folder],
    }));
  };

  const handleAddFile = () => {
    const filename = prompt("Enter filename:");
    if (filename) {
      onAddFile(filename, "");
    }
  };

  const handleRename = (oldName) => {
    if (newFileName && newFileName !== oldName) {
      onRenameFile(oldName, newFileName);
    }
    setRenamingFile(null);
    setNewFileName("");
  };

  const renderFileItem = (filename) => (
    <div
      key={filename}
      className={`flex items-center justify-between px-3 py-2 cursor-pointer rounded transition ${
        selectedFile === filename
          ? "bg-[#334155] text-[#00C6FF]"
          : "hover:bg-[#1e293b]"
      }`}
      onClick={() => onSelectFile(filename)}
    >
      <div className="flex items-center gap-2 flex-1 min-w-0">
        {renamingFile === filename ? (
          <input
            autoFocus
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            onBlur={() => handleRename(filename)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename(filename);
              if (e.key === "Escape") setRenamingFile(null);
            }}
            className="bg-[#0f172a] border border-[#334155] rounded px-2 py-1 text-sm flex-1"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="truncate text-sm">{filename}</span>
        )}
      </div>
      {renamingFile !== filename && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setRenamingFile(filename);
              setNewFileName(filename);
            }}
            className="p-1 hover:bg-[#334155] rounded"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeleteFile(filename);
            }}
            className="p-1 hover:bg-red-900 rounded"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <aside className="w-64 bg-[#1e293b] border-r border-[#334155] overflow-y-auto flex flex-col">
      <div className="p-4 border-b border-[#334155]">
        <button
          onClick={handleAddFile}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#00C6FF] text-[#0f172a] rounded font-medium hover:bg-[#00b8e6] transition text-sm"
        >
          <Plus size={16} />
          New File
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <div
            className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-[#334155] rounded transition"
            onClick={() => toggleFolder("src")}
          >
            {expandedFolders.src ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
            <span className="font-medium text-sm">src</span>
          </div>
          {expandedFolders.src && (
            <div className="pl-4">{srcFiles.map(renderFileItem)}</div>
          )}

          <div
            className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-[#334155] rounded transition mt-2"
            onClick={() => toggleFolder("public")}
          >
            {expandedFolders.public ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
            <span className="font-medium text-sm">public</span>
          </div>
          {expandedFolders.public && (
            <div className="pl-4">{publicFiles.map(renderFileItem)}</div>
          )}
        </div>
      </div>
    </aside>
  );
}

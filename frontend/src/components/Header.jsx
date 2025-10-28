"use client";

import { Menu, Share2, LogIn } from "lucide-react";

export default function Header({ onOpenProjects, currentProject }) {
  return (
    <header className="bg-[#1e293b] border-b border-[#334155] px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-[#334155] rounded transition">
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-[#00C6FF]">CipherStudio</h1>
          {currentProject && (
            <p className="text-sm text-[#94a3b8]">{currentProject}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onOpenProjects}
          className="px-4 py-2 bg-[#334155] hover:bg-[#475569] rounded transition text-sm font-medium"
        >
          Projects
        </button>
        <button className="p-2 hover:bg-[#334155] rounded transition">
          <Share2 size={20} />
        </button>
        <button className="p-2 hover:bg-[#334155] rounded transition">
          <LogIn size={20} />
        </button>
      </div>
    </header>
  );
}

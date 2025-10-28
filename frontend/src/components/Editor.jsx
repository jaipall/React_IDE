"use client";

import { useEffect, useRef } from "react";

export default function Editor({ selectedFile, code, onCodeChange }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (!window.monaco) {
      const script = document.createElement("script");
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs/loader.min.js";
      script.onload = () => {
        window.require.config({
          paths: {
            vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs",
          },
        });
        window.require(["vs/editor/editor.main"], () => {
          if (editorRef.current && !editorRef.current.editor) {
            editorRef.current.editor = window.monaco.editor.create(
              editorRef.current,
              {
                value: code,
                language: "javascript",
                theme: "vs-dark",
                automaticLayout: true,
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "JetBrains Mono, Courier New",
              }
            );

            editorRef.current.editor.onDidChangeModelContent(() => {
              onCodeChange(editorRef.current.editor.getValue());
            });
          }
        });
      };
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (editorRef.current?.editor) {
      editorRef.current.editor.setValue(code);
    }
  }, [selectedFile]);

  return (
    <div className="flex-1 flex flex-col bg-[#1e293b] border-r border-[#334155]">
      <div className="px-4 py-3 border-b border-[#334155] bg-[#0f172a]">
        <p className="text-sm font-medium text-[#94a3b8]">{selectedFile}</p>
      </div>
      <div ref={editorRef} className="flex-1" />
    </div>
  );
}

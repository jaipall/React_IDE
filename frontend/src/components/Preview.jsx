"use client";

import { useEffect, useRef } from "react";

export default function Preview({ code }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
          <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
          </style>
        </head>
        <body>
          <div id="root"></div>
          <script type="text/babel">
            ${code}
            const root = ReactDOM.createRoot(document.getElementById('root'));
            root.render(<App />);
          </script>
        </body>
      </html>
    `;

    iframeRef.current.srcDoc = html;
  }, [code]);

  return (
    <div className="flex-1 flex flex-col bg-[#0f172a] border-l border-[#334155]">
      <div className="px-4 py-3 border-b border-[#334155] bg-[#1e293b]">
        <p className="text-sm font-medium text-[#94a3b8]">Preview</p>
      </div>
      <iframe ref={iframeRef} className="flex-1 border-0" title="preview" />
    </div>
  );
}

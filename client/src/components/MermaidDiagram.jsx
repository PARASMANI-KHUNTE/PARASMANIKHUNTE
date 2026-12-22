import React, { useEffect, useId, useState } from "react";

const MermaidDiagram = ({ chart, isDarkMode }) => {
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function renderDiagram() {
      if (!chart) return;
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: isDarkMode ? "dark" : "default"
        });
        const { svg: renderedSvg } = await mermaid.render(
          `mermaid-${reactId}-${isDarkMode ? "dark" : "light"}`,
          chart
        );
        if (active) {
          setSvg(renderedSvg);
          setFailed(false);
        }
      } catch {
        if (active) {
          setFailed(true);
        }
      }
    }

    renderDiagram();
    return () => {
      active = false;
    };
  }, [chart, isDarkMode, reactId]);

  if (svg && !failed) {
    return (
      <div className="space-y-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
          Service Flow Diagram
        </div>
        <div
          className="w-full overflow-x-auto rounded-xl p-2 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:mx-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-xl font-mono text-xs overflow-x-auto ${
        isDarkMode
          ? "bg-gray-950 text-amber-300 border border-gray-800"
          : "bg-gray-100 text-gray-800 border border-gray-200"
      }`}
    >
      <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
        Service Flow Diagram
      </div>
      <pre className="whitespace-pre">{chart}</pre>
    </div>
  );
};

export default MermaidDiagram;

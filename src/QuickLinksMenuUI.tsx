import React from "react";
import { QuickLink } from "./QuickLinksMenu";

export const QuickLinksMenuUI = ({
  editor,
  links,
}: {
  editor: any;
  links: QuickLink[];
}) => {
  if (!editor) return null;

  const insertLink = (label: string, url: string) => {
    editor.commands.insertQuickLink(label, url);
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
        marginBottom: "12px",
      }}
    >
      {links.map(({ label, url }) => (
        <button
          key={url}
          type="button"
          onClick={() => insertLink(label, url)}
          style={{
            padding: "6px 12px",
            borderRadius: "16px",
            backgroundColor: "#f0f0f0",
            border: "1px solid #ccc",
            fontSize: "14px",
            cursor: "pointer",
            transition: "background-color 0.2s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#e0e0e0")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#f0f0f0")
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
};

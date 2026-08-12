import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const COMMAND = [
  { label: "Executive dashboard", path: "/executive", d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
  { label: "User security", path: "/user-security", d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
  { label: "Identity lifecycle", path: "/identity", d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
  { label: "Risk analysis", path: "/risk", d: "M3 3v18h18M18 17l-5-5-4 4-3-3" },
  { label: "Privileged access", path: "/privileged", d: "M18 11H6V8a6 6 0 0 1 12 0v3zm-6 9a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2zm7 0V12H5v8h14z" },
  { label: "Role intelligence", path: "/roles", d: "M4 6h16M4 10h16M4 14h16M4 18h16" }
];

const GOVERNANCE = [
  { label: "Access certification", path: "/certification", d: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" },
  { label: "Audit center", path: "/audit", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" },
  { label: "Access request mgmt", path: "/requests", d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z" }
];

const Icon: React.FC<{ d: string; color: string }> = ({ d, color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path d={d} />
  </svg>
);

type ItemProps = {
  label: string;
  path: string;
  d: string;
};

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const Item: React.FC<ItemProps> = ({ label, path, d }) => {
    const active = location.pathname === path;

    return (
      <div
        onClick={() => navigate(path)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px 12px",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "4px",
          fontSize: "13px",

          background: active
            ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
            : "transparent",

          color: active ? "#ffffff" : "#374151",
          fontWeight: active ? 600 : 500,
          transition: "all 0.2s"
        }}
      >
        <Icon d={d} color={active ? "#ffffff" : "#6b7280"} />
        {!collapsed && <span>{label}</span>}
      </div>
    );
  };

  return (
    <div
      style={{
        width: collapsed ? "56px" : "220px",
        minWidth: collapsed ? "56px" : "220px",
        background: "linear-gradient(180deg, #f8fafc 0%, #e5e7eb 100%)",
        color: "#1f2937",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "16px 10px",
        transition: "width 0.2s",
        overflowY: "auto"
      }}
    >
      {/* Logo + Collapse */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "1px solid #e5e7eb"
        }}
      >
        {/* Left: Logo + Text */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              borderRadius: "8px",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>

          {!collapsed && (
            <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
              <span style={{ fontWeight: 700, fontSize: "14px" }}>
                Access Shield
              </span>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Command Center
              </span>
            </div>
          )}
        </div>

        {/* Right: Collapse button */}
        <div
          onClick={() => setCollapsed(c => !c)}
          style={{ cursor: "pointer", color: "#6b7280" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={collapsed ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6"} />
          </svg>
        </div>
      </div>

      {/* COMMAND */}
      {!collapsed && (
        <div style={{ fontSize: "10px", color: "#94a3b8", marginBottom: "8px", letterSpacing: "1px" }}>
          COMMAND
        </div>
      )}
      {COMMAND.map((item, i) => (
        <Item key={i} {...item} />
      ))}

      {/* GOVERNANCE */}
      {!collapsed && (
        <div style={{ fontSize: "10px", color: "#94a3b8", margin: "16px 0 8px", letterSpacing: "1px" }}>
          GOVERNANCE
        </div>
      )}
      {GOVERNANCE.map((item, i) => (
        <Item key={i} {...item} />
      ))}
    </div>
  );
}
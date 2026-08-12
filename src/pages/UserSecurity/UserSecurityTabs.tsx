import React from "react";

type Props = {
  tabs: string[];
  activeTab: number;
  onTabChange: (i: number) => void;
};

const UserSecurityTabs: React.FC<Props> = ({ tabs, activeTab, onTabChange }) => (
  <div style={{
    display: "flex", background: "white", borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "0 20px"
  }}>
    {tabs.map((tab, i) => (
      <button
        key={i}
        onClick={() => onTabChange(i)}
        style={{
          padding: "16px 20px", border: "none", background: "none", cursor: "pointer",
          fontSize: "14px", fontWeight: activeTab === i ? 600 : 400,
          color: activeTab === i ? "#6d28d9" : "#6b7280",
          borderBottom: activeTab === i ? "2px solid #6d28d9" : "2px solid transparent",
          marginBottom: "-1px", transition: "all 0.2s", whiteSpace: "nowrap"
        }}
      >
        {tab}
      </button>
    ))}
  </div>
);

export default UserSecurityTabs;


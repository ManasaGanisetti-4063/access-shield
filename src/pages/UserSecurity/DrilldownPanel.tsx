import React from "react";
import { UserSecurityRow } from "../../types";

type Props = { user: UserSecurityRow; onClose: () => void };

const IconCircle: React.FC<{ bg: string; color: string; d: string }> = ({ bg, color, d }) => (
  <div style={{
    width: "34px", height: "34px", borderRadius: "50%", background: bg, flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center"
  }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </div>
);

const DrilldownPanel: React.FC<Props> = ({ user, onClose }) => (
  <div style={{ width: "300px", minWidth: "300px", background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "20px", display: "flex", flexDirection: "column" }}>
    {/* Header */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#6d28d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <span style={{ fontWeight: 700, fontSize: "15px" }}>Drilldown evidence</span>
      </div>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#c4c4c4", fontSize: "16px", lineHeight: 1 }}>✕</button>
    </div>

    {/* Selected user */}
    <div style={{ fontSize: "13px", color: "#6b7280", marginBottom: "18px" }}>
      Selected user <span style={{ color: "#111827", fontWeight: 700 }}>{user.UserId}</span>
    </div>

    {/* Access posture */}
    <div style={{ marginBottom: "18px" }}>
      <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Access posture</div>
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <IconCircle bg="#e9f9ee" color="#22c55e" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
        <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5", paddingTop: "4px" }}>
          <b>{user.TotalRoles}</b> roles assigned,{" "}
          <b style={{ color: user.CriticalRoles > 0 ? "#ef4444" : "#374151" }}>{user.CriticalRoles} critical roles</b>,{" "}
          {user.LastLogOn !== "—" ? `last login ${user.LastLogOn}` : "no recent business usage"}.
        </div>
      </div>
    </div>

    {/* Source evidence */}
    <div style={{ marginBottom: "18px" }}>
      <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Source evidence</div>
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <IconCircle bg="#f0edfd" color="#8b5cf6" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" />
        <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5", paddingTop: "4px" }}>
          USR02, AGR_USERS, AGR_1251, last logon and lock status.
        </div>
      </div>
    </div>

    {/* Recommended action */}
    <div>
      <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Recommended action</div>
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <IconCircle bg="#fff3e6" color="#f97316" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5", paddingTop: "4px" }}>
          {user.Risk === "High"
            ? "Create access review task and validate continued business need."
            : user.Risk === "Medium"
            ? "Schedule access certification and verify role assignments."
            : "Monitor access patterns and review periodically."}
        </div>
      </div>
    </div>
  </div>
);

export default DrilldownPanel;



// import React from "react";
// import { UserSecurityRow } from "../../types";

// type Props = { user: UserSecurityRow; onClose: () => void };

// const DrilldownPanel: React.FC<Props> = ({ user, onClose }) => (
//   <div style={{ width: "300px", minWidth: "300px", background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "20px", height: "fit-content" }}>
//     {/* Header */}
//     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
//       <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//         <span style={{ fontSize: "18px" }}>🛡️</span>
//         <span style={{ fontWeight: 700, fontSize: "15px" }}>Drilldown evidence</span>
//       </div>
//       <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#888", fontSize: "18px" }}>✕</button>
//     </div>

//     {/* Selected user */}
//     <div style={{ fontSize: "12px", color: "#888", marginBottom: "16px" }}>
//       Selected user <span style={{ color: "#667eea", fontWeight: 700 }}>{user.UserId}</span>
//     </div>

//     {/* Access posture */}
//     <div style={{ background: "#f9fafb", borderRadius: "10px", padding: "14px", marginBottom: "12px" }}>
//       <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Access posture</div>
//       <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
//         <span style={{ fontSize: "20px" }}>👤</span>
//         <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5" }}>
//           <b>{user.TotalRoles}</b> roles assigned,{" "}
//           <b style={{ color: user.CriticalRoles > 0 ? "#ef4444" : "#374151" }}>{user.CriticalRoles} critical roles</b>,{" "}
//           {user.LastLogOn !== "—" ? `last login ${user.LastLogOn}` : "no recent business usage"}.
//         </div>
//       </div>
//     </div>

//     {/* Risk badge */}
//     <div style={{ background: "#f9fafb", borderRadius: "10px", padding: "14px", marginBottom: "12px" }}>
//       <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Risk level</div>
//       <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
//         <span style={{ fontSize: "20px" }}>📊</span>
//         <span style={{
//           padding: "4px 14px", borderRadius: "12px", fontWeight: 700, fontSize: "13px",
//           background: user.Risk === "High" ? "#fef2f2" : user.Risk === "Medium" ? "#fff7ed" : "#f0fdf4",
//           color: user.Risk === "High" ? "#ef4444" : user.Risk === "Medium" ? "#f97316" : "#22c55e"
//         }}>
//           {user.Risk}
//         </span>
//         <span style={{ fontSize: "12px", color: "#888" }}>risk rating</span>
//       </div>
//     </div>

//     {/* Source evidence */}
//     <div style={{ background: "#f9fafb", borderRadius: "10px", padding: "14px", marginBottom: "12px" }}>
//       <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Source evidence</div>
//       <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
//         <span style={{ fontSize: "20px" }}>📄</span>
//         <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5" }}>
//           USR02, AGR_USERS, AGR_1251, last logon and lock status.
//         </div>
//       </div>
//     </div>

//     {/* Recommended action */}
//     <div style={{ background: "#f9fafb", borderRadius: "10px", padding: "14px" }}>
//       <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Recommended action</div>
//       <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
//         <span style={{ fontSize: "20px" }}>⚡</span>
//         <div style={{ fontSize: "13px", color: "#374151", lineHeight: "1.5" }}>
//           {user.Risk === "High"
//             ? "Create access review task and validate continued business need."
//             : user.Risk === "Medium"
//             ? "Schedule access certification and verify role assignments."
//             : "Monitor access patterns and review periodically."}
//         </div>
//       </div>
//     </div>
//   </div>
// );

// export default DrilldownPanel;

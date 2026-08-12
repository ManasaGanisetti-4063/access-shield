import React from "react";
import { TileCounts } from "../../types";

type Props = { tiles: TileCounts | null };

const cards = [
  { key: "TotalUsers",   label: "TOTAL USERS",  sub: "All active SAP users",      color: "#667eea", bg: "#eef0ff", svg: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm9 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm5 10v-2a3 3 0 0 0-3-3" },
  { key: "DormantUsers", label: "DORMANT",       sub: "No login over threshold",   color: "#f59e0b", bg: "#fffbeb", svg: "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-9V7h2v4.5l3 1.7-1 1.8L11 13z" },
  { key: "LockedUsers",  label: "LOCKED",        sub: "Currently locked users",    color: "#8b5cf6", bg: "#f5f3ff", svg: "M18 11H6V8a6 6 0 0 1 12 0v3zm-6 9a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2zm7 0V12H5v8h14z" },
  { key: "Expired",      label: "EXPIRED",       sub: "Validity expired",          color: "#f97316", bg: "#fff7ed", svg: "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-5h2v2h-2zm0-8h2v6h-2z" },
  { key: "Critical",     label: "CRITICAL",      sub: "Critical access holders",   color: "#ef4444", bg: "#fef2f2", svg: "M12 2L1 21h22L12 2zm0 3.5L20.5 19h-17L12 5.5zM11 10h2v4h-2zm0 6h2v2h-2z" }
];

const UserSecurityCards: React.FC<Props> = ({ tiles }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", marginBottom: "0" }}>
    {cards.map(card => (
      <div key={card.key} style={{
        background: "white", borderRadius: "12px", padding: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        borderTop: `3px solid ${card.color}`
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <div style={{ background: card.bg, borderRadius: "50%", width: "42px", height: "42px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={card.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={card.svg} />
            </svg>
          </div>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#9ca3af", letterSpacing: "0.5px" }}>{card.label}</span>
        </div>
        <div style={{ fontSize: "34px", fontWeight: 700, color: card.color, lineHeight: 1 }}>
          {tiles ? (tiles as any)[card.key].toLocaleString() : "—"}
        </div>
        <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "6px" }}>{card.sub}</div>
      </div>
    ))}
  </div>
);

export default UserSecurityCards;

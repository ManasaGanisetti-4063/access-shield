import React, { useEffect, useState } from "react";
import { UserSecurityRow } from "../../types";

type Props = {
  data: UserSecurityRow[];
  selectedUser: UserSecurityRow | null;
  onSelectUser: (u: UserSecurityRow) => void;
};

const riskStyle = (risk: string): React.CSSProperties => {
  if (risk === "High")   return { background: "#fdeaea", color: "#e11d48", padding: "4px 14px", borderRadius: "12px", fontSize: "12px", fontWeight: 700, display: "inline-block" };
  if (risk === "Medium") return { background: "#fef2e2", color: "#ea7c1e", padding: "4px 14px", borderRadius: "12px", fontSize: "12px", fontWeight: 700, display: "inline-block" };
  return { background: "#e8f9ee", color: "#16a34a", padding: "4px 14px", borderRadius: "12px", fontSize: "12px", fontWeight: 700, display: "inline-block" };
};

const statusStyle = (s: string): React.CSSProperties =>
  s === "Active"
    ? { background: "#e8f9ee", color: "#16a34a", padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "5px" }
    : { background: "#fdeaea", color: "#e11d48", padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "5px" };

const accentColor = (risk: string) =>
  risk === "High" ? "#e11d48" : risk === "Medium" ? "#f5a623" : "#22c55e";

const actionLabel = (risk: string) => {
  if (risk === "High")   return { label: "Disable ›", color: "#ef4444" };
  if (risk === "Medium") return { label: "Certify ›", color: "#f97316" };
  return { label: "Review ›", color: "#667eea" };
};

const PAGE_SIZE = 5;

const UserSecurityTable: React.FC<Props> = ({ data, selectedUser, onSelectUser }) => {
  const filtered = data;
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Reset to page 1 whenever the underlying data set changes (e.g. tab switch)
  useEffect(() => {
    setPage(1);
  }, [filtered]);

  const startIdx = (page - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const pageNumbers = (): number[] => {
    const nums: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);
    for (let n = Math.max(1, end - 4); n <= end; n++) nums.push(n);
    return nums;
  };

  return (
    <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      {/* Table header */}
      <div style={{ padding: "20px", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "16px" }}>User security review</div>
          <div style={{ fontSize: "12px", color: "#888", marginTop: "2px" }}>Investigation-oriented list with risk and next action</div>
        </div>
        <button style={{
          padding: "8px 16px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "white",
          cursor: "pointer", fontSize: "13px", fontWeight: 600, color: "#374151",
          display: "flex", alignItems: "center", gap: "6px"
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Export
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Rows */}
      <div style={{ padding: "16px 20px 4px" }}>
        {/* Column headers */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1.1fr 1fr 1fr 1fr 1fr",
          padding: "0 20px 10px",
          fontSize: "11px", fontWeight: 700, color: "#9ca3af", letterSpacing: "0.5px"
        }}>
          <div>USER</div>
          <div>TYPE</div>
          <div>LAST LOGON</div>
          <div>STATUS</div>
          <div>CRIT. ROLE</div>
          <div>RISK</div>
          <div></div>
        </div>

        {pageRows.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#aaa" }}>No users found</div>
        ) : (
          pageRows.map((row, i) => {
            const isSelected = selectedUser?.UserId === row.UserId;
            const action = actionLabel(row.Risk);
            return (
              <div
                key={i}
                onClick={() => onSelectUser(row)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1.1fr 1fr 1fr 1fr 1fr",
                  alignItems: "center",
                  background: isSelected ? "#f5f3ff" : "white",
                  borderRadius: "10px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  borderLeft: `4px solid ${isSelected ? "#6d28d9" : accentColor(row.Risk)}`,
                  padding: "14px 20px",
                  marginBottom: "10px",
                  cursor: "pointer"
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: "#4f46e5", fontSize: "14px" }}>{row.UserId}</div>
                  <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "2px" }}>{row.UserName}</div>
                </div>
                <div style={{ color: "#374151", fontSize: "13px" }}>{row.UserType}</div>
                <div style={{ color: "#374151", fontSize: "13px" }}>{row.LastLogOn}</div>
                <div>
                  <span style={statusStyle(row.Status)}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "currentColor" }} />
                    {row.Status}
                  </span>
                </div>
                <div style={{ color: "#374151", fontSize: "13px" }}>{row.CriticalRoles}</div>
                <div>
                  <span style={riskStyle(row.Risk)}>{row.Risk}</span>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ color: action.color, fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>{action.label}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {filtered.length > 0 && (
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 20px", borderTop: "1px solid #f3f4f6"
        }}>
          <div style={{ fontSize: "12px", color: "#9ca3af" }}>
            Showing {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filtered.length)} of {filtered.length}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                width: "28px", height: "28px", borderRadius: "6px", border: "1px solid #e5e7eb",
                background: "white", cursor: page === 1 ? "default" : "pointer",
                color: page === 1 ? "#d1d5db" : "#374151",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {pageNumbers().map(n => (
              <button
                key={n}
                onClick={() => setPage(n)}
                style={{
                  minWidth: "28px", height: "28px", padding: "0 6px", borderRadius: "6px",
                  border: n === page ? "none" : "1px solid #e5e7eb",
                  background: n === page ? "#6d28d9" : "white",
                  color: n === page ? "white" : "#374151",
                  fontWeight: n === page ? 700 : 400,
                  fontSize: "12px", cursor: "pointer"
                }}
              >
                {n}
              </button>
            ))}

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                width: "28px", height: "28px", borderRadius: "6px", border: "1px solid #e5e7eb",
                background: "white", cursor: page === totalPages ? "default" : "pointer",
                color: page === totalPages ? "#d1d5db" : "#374151",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSecurityTable;





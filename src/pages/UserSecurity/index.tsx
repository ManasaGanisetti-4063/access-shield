import React, { useEffect, useState } from "react";
import {
  getTileCounts,
  getUserSecurityData,
  getDormantUsers,
  getLockedUsers,
  getExpiredUsers,
  getCriticalUsers
} from "../../api/accessShieldApi";
import { TileCounts, UserSecurityRow } from "../../types";
import UserSecurityCards from "./UserSecurityCards";
import UserSecurityTabs from "./UserSecurityTabs";
import UserSecurityTable from "./UserSecurityTable";
import DrilldownPanel from "./DrilldownPanel";

const TABS = ["User access review", "Dormant users", "Locked users", "Expired users", "Critical users"];

const TAB_FETCHERS = [
  getUserSecurityData,
  getDormantUsers,
  getLockedUsers,
  getExpiredUsers,
  getCriticalUsers
];

const UserSecurity: React.FC = () => {
  const [tiles, setTiles]           = useState<TileCounts | null>(null);
  const [rows, setRows]             = useState<UserSecurityRow[]>([]);
  const [activeTab, setActiveTab]   = useState(0);
  const [selectedUser, setSelectedUser] = useState<UserSecurityRow | null>(null);
  const [loading, setLoading]       = useState(true);      // initial page load (tiles + tab 0)
  const [tableLoading, setTableLoading] = useState(false);  // subsequent tab switches

  // Initial load: tile counts + default tab data
  useEffect(() => {
    Promise.all([getTileCounts(), getUserSecurityData()])
      .then(([t, u]) => { setTiles(t); setRows(u); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Refetch rows whenever the active tab changes (skip the very first render,
  // since the initial load above already fetched tab 0's data)
  useEffect(() => {
    if (loading) return;
    setTableLoading(true);
    setSelectedUser(null);
    TAB_FETCHERS[activeTab]()
      .then(u => setRows(u))
      .catch(() => setRows([]))
      .finally(() => setTableLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  return (
    <div style={{ padding: "0", height: "100%" }}>
      {/* Header banner */}
      <div style={{
        background: "linear-gradient(115deg, #1d4ed8 0%, #7c3aed 55%, #a21caf 100%)",
        padding: "24px 32px", color: "white",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start"
      }}>
        <div>
          <div style={{ fontSize: "12px", opacity: 0.85, marginBottom: "6px", letterSpacing: "0.5px" }}>
            SAP SECURITY • ACCESS RISK • ROLE GOVERNANCE • AUDIT INTELLIGENCE
          </div>
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>User security</h1>
        </div>
        <div style={{
          position: "relative", width: "36px", height: "36px", borderRadius: "50%",
          background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
        }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span style={{
            position: "absolute", top: "-3px", right: "-3px", background: "#ef4444", color: "white",
            fontSize: "10px", fontWeight: 700, borderRadius: "50%", width: "16px", height: "16px",
            display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #6d28d9"
          }}>3</span>
        </div>
      </div>

      <div style={{ padding: "24px 32px" }}>
        {/* Tabs + Cards */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>Loading...</div>
        ) : (
          <>
            <UserSecurityTabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
            <div style={{ marginTop: "20px" }}>
              <UserSecurityCards tiles={tiles} />
            </div>
            <div style={{ display: "flex", gap: "20px", marginTop: "20px", alignItems: "stretch" }}>
              <div style={{ flex: 1 }}>
                {tableLoading ? (
                  <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "60px", textAlign: "center", color: "#9ca3af" }}>
                    Loading...
                  </div>
                ) : (
                  <UserSecurityTable
                    data={rows}
                    selectedUser={selectedUser}
                    onSelectUser={setSelectedUser}
                  />
                )}
              </div>
              {selectedUser && (
                <DrilldownPanel user={selectedUser} onClose={() => setSelectedUser(null)} />
              )}
            </div>

            {/* Footer note */}
            <div style={{
              marginTop: "20px", background: "#f3f2fb", borderRadius: "10px", padding: "16px 20px",
              display: "flex", gap: "12px", alignItems: "flex-start"
            }}>
              <div style={{
                width: "22px", height: "22px", borderRadius: "50%", background: "#6d28d9", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "12px", fontWeight: 700
              }}>i</div>
              <div style={{ fontSize: "13px", color: "#4b5563", lineHeight: "1.6" }}>
                Fiori Horizon concept — side navigation, icon tab bar, and object-status table match standard Fiori conventions.
                <br />
                Shell bar and filter bar removed per feedback; page assumes it renders inside the existing Fiori Launchpad shell.
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserSecurity;
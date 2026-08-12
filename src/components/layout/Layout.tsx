import React from "react";
import Sidebar from "./Sidebar";

type Props = { children: React.ReactNode };

const Layout: React.FC<Props> = ({ children }) => (
  <div style={{ display: "flex", height: "100%", minHeight: "100vh", width: "100%", overflow: "hidden", fontFamily: "'72', Arial, sans-serif" }}>
    <Sidebar />
    <div style={{ flex: 1,  background: "#f5f6f7" }}>
      {children}
    </div>
  </div>
);

export default Layout;
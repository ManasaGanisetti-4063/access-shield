import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import UserSecurity from "./pages/UserSecurity";

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ padding: "32px", color: "#374151" }}>
    <h2>{title}</h2>
    <p style={{ color: "#888" }}>Coming soon...</p>
  </div>
);

const App: React.FC = () => (
  <Layout>
    <Routes>
      <Route path="/"                element={<Navigate to="/user-security" replace />} />
      <Route path="/user-security"   element={<UserSecurity />} />
      <Route path="/executive"       element={<Placeholder title="Executive Dashboard" />} />
      <Route path="/identity"        element={<Placeholder title="Identity Lifecycle" />} />
      <Route path="/risk"            element={<Placeholder title="Risk Analysis" />} />
      <Route path="/privileged"      element={<Placeholder title="Privileged Access" />} />
      <Route path="/roles"           element={<Placeholder title="Role Intelligence" />} />
      <Route path="/certification"   element={<Placeholder title="Access Certification" />} />
      <Route path="/audit"           element={<Placeholder title="Audit Center" />} />
      <Route path="/requests"        element={<Placeholder title="Access Request Mgmt" />} />
      <Route path="*"                element={<Navigate to="/user-security" replace />} />
    </Routes>
  </Layout>
);

export default App;

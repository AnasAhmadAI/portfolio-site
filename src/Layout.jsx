// File: src/Layout.jsx
import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/" style={{ marginRight: 12 }}>Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <div style={{ padding: 12 }}>
        <Outlet />
      </div>
    </>
  );
}

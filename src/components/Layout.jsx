import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { C } from "../theme";

export default function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.dark }}>
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0, background: C.dark }}>
        <Outlet />
      </main>
    </div>
  );
}

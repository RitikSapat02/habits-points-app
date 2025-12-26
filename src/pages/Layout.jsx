import { Outlet } from "react-router-dom";
import Navbar from "../componenets/Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <h1 className="text-3xl font-bold">Habits & Rewards</h1>
      <Navbar />
      <Outlet />
    </div>
  );
}

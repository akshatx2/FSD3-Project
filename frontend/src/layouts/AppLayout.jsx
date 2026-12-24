import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t bg-white px-6 py-4 text-center text-sm text-slate-500">
          © 2026 Akshat Gupta | Roll No: 2500320100138
        </footer>
      </div>
    </div>
  );
}

export default AppLayout;
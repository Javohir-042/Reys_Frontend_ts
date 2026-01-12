import Header from "../Layout/Header/header";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto p-6 ">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;

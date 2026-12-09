import Sidebar from "../components/static/Sidebar";
import Header from "../components/static/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex min-h-screen w-full overflow-hidden">

      <aside className="w-[260px] shrink-0">
        <Sidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col ">

        <Header />

        <main className="min-w-0 flex-1 overflow-y-auto mx-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Layout;
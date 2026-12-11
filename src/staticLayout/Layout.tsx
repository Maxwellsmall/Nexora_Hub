
import Sidebar from "../components/static/Sidebar";
import Header from "../components/static/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden">

      <aside className="w-[260px] h-screen shrink-0 overflow-hidden">
        <Sidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col h-screen">

        <div className="shrink-0">
          <Header />
        </div>

        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden mx-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Layout;

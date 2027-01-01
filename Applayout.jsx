import { Outlet } from "react-router";
import Header from "./src/ui/Header";
import Siderbar from "./src/ui/Siderbar";

const Applayout = () => {
  return (
    <div className="grid min-h-dvh grid-cols-[18rem_1fr] grid-rows-[auto_1fr] bg-gray-50">
      <Header />
      <Siderbar />
      <main className="overflw0 px-16 pt-16 pb-24">
        <div className="mx-auto flex max-w-[120rem] flex-col gap-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Applayout;

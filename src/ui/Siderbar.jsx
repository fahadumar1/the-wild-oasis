import Uploader from "../data/Uploader";
import Logo from "./Logo";
import MainNav from "./MainNav";
const Siderbar = () => {
  return (
    <aside className="row-span-full space-y-12 border-r border-gray-100 bg-white px-8 py-12">
      <Logo />
      <MainNav />
      <Uploader />
    </aside>
  );
};

export default Siderbar;

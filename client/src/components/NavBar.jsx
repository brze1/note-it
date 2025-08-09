import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">ThinkBoard</h1>
          <div className="flex items-center gap-4  ">
            <Link to={"/create"} className="btn btn-primary transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-primary/80">
              <PlusIcon className="size-5" />
              <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
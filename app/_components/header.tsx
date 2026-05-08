import Link from "next/link";
import { cn } from "../_utils";

function Header({ className = "" }: { className?: string }) {
  return (
    <div className={cn("flex justify-between items-center py-4", className)}>
      <Link href="/" className="text-2xl font-bold">
        <span className="w-1 h-4 bg-orange-300 inline-block mr-1 rotate-12"></span>
        <span className="w-1 h-4 bg-orange-300 inline-block rotate-12 mr-1"></span>
        RK
      </Link>
    </div>
  );
}

export default Header;

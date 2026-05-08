import { cn } from "@/app/_utils";

function Footer({ className = "" }: { className?: string }) {
  return (
    <div className={cn("border-t border-gray-200 py-3", className)}>
      <p className="text-sm text-gray-500 text-center">
        &copy; {new Date().getFullYear()} Rishabh Kumar. All rights reserved.
      </p>
    </div>
  );
}

export default Footer;

import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
};

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="mb-6">
        <span className="text-8xl font-bold text-gray-300">4</span>
        <span className="text-8xl font-bold text-orange-300">0</span>
        <span className="text-8xl font-bold text-gray-300">4</span>
      </div>

      <h1 className="text-2xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h1>

      <p className="text-gray-500 mb-8 max-w-md">
        Oops! The page you&apos;re looking for doesn&apos;t exist or has been
        moved.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gray-500 text-white px-6 py-3 rounded-full text-sm font-medium hover:shadow-sm text-shadow-sm transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;

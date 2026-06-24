import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-6">
        <p className="text-8xl font-serif-sc font-black text-gradient-cinnabar">404</p>
        <h1 className="font-serif-sc font-bold text-2xl text-cream">Page Not Found</h1>
        <p className="text-stone max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cinnabar text-white text-sm font-medium hover:bg-cinnabar-light transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

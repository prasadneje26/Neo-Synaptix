import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: "#08080e" }}
    >
      {/* glow */}
      <div
        className="absolute w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(124,58,237,0.18)" }}
      />

      <div className="relative z-10">
        <p className="text-8xl font-bold gradient-text mb-4">404</p>
        <h1 className="text-2xl font-semibold text-white mb-3">Page Not Found</h1>
        <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
          Looks like this page drifted into the void.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

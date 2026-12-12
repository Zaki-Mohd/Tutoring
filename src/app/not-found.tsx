import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <span className="rounded-lg bg-[#C6F932] px-3 py-1 font-mono text-xs font-bold text-[#141517]">
        404
      </span>
      <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#52565E] dark:text-[#A1A6B0]">
        The page you&apos;re looking for doesn&apos;t exist. Head back home to
        explore subjects and book a class.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-[#141517] px-5 py-2.5 text-sm font-bold text-[#C6F932] hover:bg-[#272A30] dark:bg-[#C6F932] dark:text-[#141517]"
      >
        Back to home
      </Link>
    </div>
  );
}

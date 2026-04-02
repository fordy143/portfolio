export function Footer() {
  return (
    <footer className="border-t px-4 py-8 dark:border-neutral-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 text-sm text-gray-600 dark:text-gray-300 md:flex-row">
        <p>© {new Date().getFullYear()} Hengert Ford Kabristante. All rights reserved.</p>
        <p>Built with Next.js, TypeScript, and Tailwind.</p>
      </div>
    </footer>
  );
}

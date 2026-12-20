export function Footer() {
  return (
    <footer className="flex flex-col gap-2 py-12 font-mono text-sm text-muted-foreground sm:flex-row sm:justify-between mt-18">
      <p>© {new Date().getFullYear()} Leo Gonzalez</p>
      <p>Built with Next.js and Tailwind</p>
    </footer>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-ink)] py-10 text-center text-white">
      <p className="text-lg font-bold">MEDICARE PLUS</p>
      <p className="mx-auto mt-2 max-w-md text-xs text-white/60">
        A concept clinic website demo designed and built by{' '}
        <a href="https://abhishek-sain.github.io/bigcreater65/" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
          BIGCREATER65
        </a>
        . Not a real clinic. Do not share real medical information through this demo.
      </p>
    </footer>
  )
}

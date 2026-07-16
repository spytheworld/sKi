import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground font-display text-lg leading-none">
            s
          </span>
          <span className="font-display text-2xl leading-none">
            Ki<span className="text-primary">.</span>
          </span>
          <div className="ml-2 flex flex-col text-[8px] font-semibold uppercase tracking-[0.15em] text-muted-foreground leading-[1.35]">
            <span>Strategic</span>
            <span>Conversational</span>
            <span>Intelligence</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link
            to="/training"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Training
          </Link>
          <Link
            to="/personalities"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Personalities
          </Link>
          <Link
            to="/scenarios"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Scenarios
          </Link>
          <Link
            to="/vocal-coach"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Vocal Coach
          </Link>
          <Link
            to="/pricing"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Pricing
          </Link>
          <Link
            to="/about"
            className="hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/auth"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline"
          >
            Sign in
          </Link>
          <Link
            to="/training"
            className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-px"
          >
            Try a spar →
          </Link>
        </div>
      </div>
    </header>
  );
}

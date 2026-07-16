import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-4xl">
            sKi<span className="text-primary">.</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            The sparring gym for conversation. Train against 14 AI personalities until difficult
            people stop scaring you.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Product
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/training" className="hover:text-primary">
                Training
              </Link>
            </li>
            <li>
              <Link to="/personalities" className="hover:text-primary">
                Personalities
              </Link>
            </li>
            <li>
              <Link to="/scenarios" className="hover:text-primary">
                Scenarios
              </Link>
            </li>
            <li>
              <Link to="/vocal-coach" className="hover:text-primary">
                Vocal Coach
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-primary">
                Pricing
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Company
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <a href="mailto:hello@ski.app" className="hover:text-primary">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Project sKi. All rights reserved.</div>
          <div>Built for people who negotiate for a living.</div>
        </div>
      </div>
    </footer>
  );
}

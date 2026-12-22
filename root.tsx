import { Link, Links, Meta, NavLink, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <Link to="/" className="brand">Dinable</Link>
          <nav aria-label="Main">
            <NavLink to="/restaurants">Restaurants</NavLink>
            <NavLink to="/how-it-works">How it works</NavLink>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>Starting in Connecticut. Free for diners.</footer>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

import { createRootRoute, Outlet } from "@tanstack/react-router";
import "../App.css";
import Navigation from "../components/Navigation";
import NotFound from "../components/NotFound";

export const Route = createRootRoute({
  component: () => (
    <>
      <Navigation />

      <main>
        <Outlet />
      </main>
    </>
  ),
  errorComponent: () => (
    <>
      <Navigation />

      <main>
        <NotFound />
      </main>
    </>
  ),
});

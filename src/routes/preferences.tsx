import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";

export const Route = createFileRoute("/preferences")({
  component: lazyRouteComponent(
    () => import("../features/preferences/PreferencesSetupPage"),
    "PreferencesSetupPage",
  ),
});

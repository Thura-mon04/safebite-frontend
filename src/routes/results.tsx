import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'

export const Route = createFileRoute('/results')({
  component: lazyRouteComponent(
    () => import('../pages/results/ResultsPage'),
    'ResultsPage',
  ),
})

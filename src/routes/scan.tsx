import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'

export const Route = createFileRoute('/scan')({
  component: lazyRouteComponent(
    () => import('../features/scan/ScanPage'),
    'ScanPage',
  ),
})

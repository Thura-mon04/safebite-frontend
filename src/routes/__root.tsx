import { createRootRoute, Outlet } from '@tanstack/react-router'
import { ScanProvider } from '../features/scan/ScanProvider'

export const Route = createRootRoute({
  component: () => (
    <ScanProvider>
      <Outlet />
    </ScanProvider>
  ),
})

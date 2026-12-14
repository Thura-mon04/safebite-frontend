import {
  createRootRoute,
  Outlet,
  redirect,
} from '@tanstack/react-router'
import { ScanProvider } from '../features/scan/ScanProvider'
import { isOnboardingComplete } from '../lib/storage'
import { NotFoundPage } from '../pages/status/NotFoundPage'

export const Route = createRootRoute({
  beforeLoad: ({ location }) => {
    // Preferences is always reachable so first-run users can complete
    // onboarding and returning users can edit their saved selections.
    if (location.pathname === '/preferences' || isOnboardingComplete()) {
      return
    }

    // Resolved synchronously before the matched page renders, so Home never
    // paints first. `replace` keeps the first-run redirect out of history.
    throw redirect({ to: '/preferences', replace: true })
  },
  notFoundComponent: NotFoundPage,
  component: () => (
    <ScanProvider>
      <Outlet />
    </ScanProvider>
  ),
})

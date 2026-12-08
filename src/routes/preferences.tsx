import { createFileRoute } from '@tanstack/react-router'
import { PreferencesSetupPage } from '../features/preferences/PreferencesSetupPage'

export const Route = createFileRoute('/preferences')({
  component: PreferencesSetupPage,
})

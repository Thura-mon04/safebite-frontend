import {
  createHashHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

// Hash-based routing per decision D7: the production nginx history fallback
// is unverified, so deep links must not depend on server configuration.
const router = createRouter({
  routeTree,
  history: createHashHistory(),
  // Lazy route chunks are fetched when the user signals intent (hover/focus/
  // touch), keeping first paint light without sacrificing nav responsiveness.
  defaultPreload: 'intent',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => {
  return <RouterProvider router={router} />
}

export default App

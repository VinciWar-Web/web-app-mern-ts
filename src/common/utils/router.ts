// Defining types for app and API routes
type AppRoutes = {
  login: string
  home: string
  user: string
}

type ApiRoutes = {
  login: string
  users: string
}

// Navigation routes in the app
export const APP_ROUTES: Readonly<AppRoutes> = Object.freeze({
  // Public Routes
  login: '/',

  // Private Routes
  home: '/home',
  user: '/user',
})

// Routes for API endpoints
export const API_ROUTES: Readonly<ApiRoutes> = Object.freeze({
  login: '/auth/login',
  users: '/users',
})


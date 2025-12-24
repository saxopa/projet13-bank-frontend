import { createBrowserRouter } from 'react-router-dom'
import Layout from './layout/index' // Ton squelette global

// Import des pages
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import User from './pages/User'

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Le Layout englobe tout
    children: [
      {
        path: "/", // La racine affiche Home
        element: <Home />
      },
      {
        path: "/login", // L'URL /login affiche SignIn
        element: <SignIn />
      },
      {
        path: "/profile", // L'URL /profile affiche User
        element: <User />
      }
    ]
  }
])
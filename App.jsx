import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import RootLayout from './RootLayout.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import Landing from './Landing.jsx'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
import Dashboard from './Dashboard.jsx'
import NewLogEntry from './NewLogEntry.jsx'
import History from './History.jsx'
import Insights from './Insights.jsx'
import Profile from './Profile.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> },
      {
        path: '/dashboard',
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
      },
      {
        path: '/log/new',
        element: <ProtectedRoute><NewLogEntry /></ProtectedRoute>,
      },
      {
        path: '/history',
        element: <ProtectedRoute><History /></ProtectedRoute>,
      },
      {
        path: '/insights',
        element: <ProtectedRoute><Insights /></ProtectedRoute>,
      },
      {
        path: '/profile',
        element: <ProtectedRoute><Profile /></ProtectedRoute>,
      },
    ],
  },
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="bottom-center" />
    </>
  )
}

export default App
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import{createBrowserRouter, RouterProvider} from 'react-router-dom'

// pages
import Home from './routes/home.jsx'
import Countdown from './routes/Countdown.jsx'

// context
import {CountdownProvider} from './context/CountdownContext.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/countdown",
        element: <Countdown />
      }
    ]
  }
])

React.DOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CountdownProvider>
      <RouterProvider router={router} />
    </CountdownProvider>
  </React.StrictMode>,
)

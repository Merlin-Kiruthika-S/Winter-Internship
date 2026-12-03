
import { useState } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate
} from 'react-router-dom'

import './App.css'

// Existing components and pages
import Admin from './pages/Admin'
import Marks from './pages/Marks'
import Home from './pages/Home'
import CallApi from './CallApi.jsx'
import Login from './Login.jsx'
import DashboardLayout from './components/DashboardLayout'

// Task Management components
import Layout from './task-management/components/Layout'
import TaskHome from './task-management/pages/Home'
import Tasks from './task-management/pages/Tasks'

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <BrowserRouter>

      <Routes>

        {/* Existing routes */}

        <Route path="/" element={<DashboardLayout />} />

        <Route path="/Home" element={<Home />} />

        <Route
          path="/admin"
          element={
            isAuthenticated
              ? <Admin />
              : <Navigate to="/Login" />
          }
        />

        <Route path="/Marks" element={<Marks />} />

        <Route path="/CallApi" element={<CallApi />} />

        <Route
          path="/Login"
          element={
            <Login
              onLogin={() => setIsAuthenticated(true)}
            />
          }
        />

        {/* Task Management Workspace */}

        <Route path="/workspace" element={<Layout />}>

          <Route index element={<TaskHome />} />

          <Route path="tasks" element={<Tasks />} />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App

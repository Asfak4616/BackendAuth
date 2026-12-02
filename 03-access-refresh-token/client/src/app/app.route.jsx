import { createBrowserRouter, Navigate } from "react-router"
import Register from "../modules/pages/Register"
import Profile from "../modules/pages/Profile"


const router = createBrowserRouter([
    {
        path:"/",
        element:<Navigate to="/register" replace />
    },
    {
        path:"/register",
        element:<Register />
    },
    {
        path:"/profile",
        element:<Profile />
    }
])

export default router;
import { createBrowserRouter } from "react-router-dom"
import {  } from "../lib/queryClient"

import HomePage from "../pages/HomePage"
import App from "../App"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
        ]
    }
])

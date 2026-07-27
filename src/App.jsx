import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"
import Navbar from "./components/Navbar"
import Login from "./components/Auth/Login"
import Home from "./pages/Main/Home"


function App() {
  const Layout = () => {
    return (
      <div>
        <Navbar />
        <div>
          <div id="side-bar">
            side bar
          </div>
          <div id="content-bar">
            <Outlet />
          </div>

        </div>
      </div>
    )
  }






  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
      ]
    },
    {
      path: '/login',
      element: <Login />,
    }
  ])

  return <RouterProvider router={router} />

}

export default App
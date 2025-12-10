// App.js
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import Layout from "./Component/layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Subject from "./pages/Subject";
import Schedule from "./pages/Schedule";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/profile", element: <Profile /> },
      {path:"/dashboard",element:<Dashboard/>},
      {path:"/subjects",element:<Subject/>},
      {path:"/schedule",element:<Schedule/>}
    ],
  },
]);

function App() {
  return (
    <RouterProvider
      router={router}
      fallbackElement={
        <AuthProvider>
         
        </AuthProvider>
      }
    />
  );
}

export default App;

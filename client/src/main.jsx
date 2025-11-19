import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Login from './pages/Auth/Login.jsx'
import Signup from './pages/Auth/Signup.jsx'
import Homes from './pages/home/Homes.jsx'
import { store } from "./store/store.js"
import { Provider } from 'react-redux'
import ProtectedRoutes from './store/component/utiles/ProtectedRoutes.jsx'

let router=createBrowserRouter([
  {
    path:"/",
    element:<ProtectedRoutes>
      <Homes/>
      </ProtectedRoutes>,
  },
  {
    path:"/login",
    element:<Login/>,
  },
  {
    path:"/signup",
    element:<Signup/>,
  },
])

createRoot(document.getElementById('root')).render(

   <Provider store={store}>
      <App />
   <RouterProvider  router={router}/>
   </Provider>

)

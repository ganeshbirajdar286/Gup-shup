import{ React,useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const ProtectedRoutes = ({children}) => {
   const {isAuthenticated,screenLoading}=useSelector((state)=>state.userReducer)
   console.log(isAuthenticated,screenLoading)
   const navigated =useNavigate()

   useEffect(()=>{
    
       if(!isAuthenticated && !screenLoading) navigated("/login")
   },[isAuthenticated,screenLoading])


  return (
    children
  )
}

export default ProtectedRoutes

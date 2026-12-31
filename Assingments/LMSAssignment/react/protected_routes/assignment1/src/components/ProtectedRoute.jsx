import { Children } from "react";
import { Navigate } from "react-router-dom"
const ProtectedRoute = () => {
  const isLoggidIn=true;
  if(!isLoggidIn){
    return <Navigate to="/login"/>;
  }
    return Children;
  
}

export default ProtectedRoute;
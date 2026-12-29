import { useEffect } from "react"
import { useState } from "react"
const Users = () => {
    const[users,setusers]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{ return response.json()}).then((data)=>{setusers(data)})
        .catch((error)=>{
            console.log("error in fetching",error);
        })

    },[]);
  return (
    <>
    <div className="grid grid-cols-2 gap-3">
         {
        users.map((user)=>{
            return(
                <div>
                  <div key={user.id} className="border-2 text-center p-4">
                  <p>name:{user.name}</p>
                  <p>username:{user.username}</p>
                  <p>email:{user.email}</p>
                  <p>phone:{user.phone}</p>
                  <p>website:{user.website}</p>
                </div>
                </div>
            )
        })
    }
    </div>
   
    </>
  )
}

export default Users
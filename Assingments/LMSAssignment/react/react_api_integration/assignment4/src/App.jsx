import api from "./api/axiosInstance"
import { useEffect } from "react"
import { useState } from "react"
const App = () => {
  const [students,setStudents]=useState([])
useEffect(()=>{
  api.get("/users").then((response)=>{setStudents(response.data)})
},[])
  return (
    <>

    {/* <div>
    //Assignment 4
      <h1>Axios Configuration</h1>
      <p className="text-red-500 text-9xl">reusable Axios configuration is ready.</p>
    </div> */}
    <div>
      <h1>StudentDetails</h1>
      <div className="border-2">
        {
          students.map((student)=>{
            return(

              <li key={student.id} className="border-2 text-center">
                <p>name:{student.name}</p>
                <p>email:{student.email}</p>
                <p>phone:{student.phone}</p>
              </li>
            )

          })
        }
      </div>
    </div>
    </>
  )
}

export default App


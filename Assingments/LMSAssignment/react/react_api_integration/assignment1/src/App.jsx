import Student from "./Student.json"
import Information from "./Information"
const App = () =>   {
  return (
    <>
      {
      Student.map((data)=>  {
        return (
            <ul className="list-disc ml-7 border-2">
            <li key=  {data.id}>
            <p>id :  {data.id}</p>
            <p>name:  {data.name}</p>
            <p>age:  {data.age}</p>
           <p>course:  {data.course}</p>
           <p>Active:  {data.isActive}</p>
          </li>
          </ul>
        )
      })
    }
    <Information/>
    </>
  )
}

export default App
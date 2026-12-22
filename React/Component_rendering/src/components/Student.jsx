const Student = () => {
    const Subject =["html","css","js","react"]
    const StudentData=[
        {name:"hemant",
            subject:"maths",
        }
        ,
         {name:"kalpesh",
            subject:"english",
        },
         {name:"prince",
            subject:"java",
        }
        , {name:"nikhil",
            subject:"html",
        },
    ];
  return (
<>
    <div>Student</div>
    <div>{Subject[0]}</div>
    <div>{Subject[1]}</div>
    <div>{Subject[2]}</div>
    <ul>
        {StudentData.map((item,idx)=>(
            <li key={idx}>
                {item.name}learing {item.subject}
            </li>
        ))}
    </ul>
</>
  )
}

export default Student
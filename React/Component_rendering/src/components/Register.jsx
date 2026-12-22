const Register = () => {
  function takeinput(e){
   console.log(e.target.value);
  }
  let a=10;
  let b=22;
  return (
<>
    <div>Register</div>
    <input type="text" onChange={takeinput}/>
    <p>value of a is {a}</p>
    {a==10 && b==20 ?<p>value of {a}</p> :<p>A for apple</p> }
</>
  )
}

export default Register
async function getnewjoke()
{
  try{
    const response=await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart");
    const data=await response.json();
    document.getElementById("setup").innerText=data.setup;
    document.getElementById("delivery").innerText=data.delivery;

  }
  catch (e) 
  {
console.log(e.message)
  }
  finally 
  {
console.log("api calling is done")
  }
}
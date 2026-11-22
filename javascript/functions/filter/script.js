const array=[
    {name:"samsung",price:2500},
    {name:"redmi",price:600},
    {name:"mi",price:1000}
]
const filtered=array.filter((element)=>{
    return element.price;
})
console.log(filtered)
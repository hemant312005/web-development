import React from 'react'

const AddProduct = () => {
   const handlesaveProducts=()=>{};
   
  return (
    <div className='90vh'>
      <form className='border border-gray-400 p-2 rounded focus:outline-green-400'>
      <input type="text" name="id" placeholder="enter the id"/>
      <input type="text" />
      <input type="text" />
      </form>
      <div>
        <button onClick={()=>Navigate("/products")} className='bg-gray-300 px-5 rounded hover:bg-amber-500'>Back to Product</button>
        <button onclick={handlesaveProducts}>save Product</button>
      </div>
      <h3>Add New Product</h3>
    </div>
  )
}

export default AddProduct
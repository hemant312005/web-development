
 const Product = (props) => {
    function AddtoCart(){
        props.selectedProduct(props.pdtName)
    }
  return (
    <>
    <div className='flex justify-between items-center'>
    <div className='border rounded m-3 p-6 w-lg'>
       <img
         src="./image.png"
        alt="Product"
        className="w-full h-40 object-cover"
      />
    <div className="text-lg font-bold text-red-400">{props.pdtName}</div>
    <button className='border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded' onClick={(AddtoCart)}>
        Buy
    </button>
    </div>
    </div>
    </>
    
  )
}
export default Product;

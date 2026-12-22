import Product from "../components/product";
const Display = () => {
    function selectedProduct(productName){
        console.log(productName);
    }
  return (
<>
    <div>
        <hr />
        <h1 className='text-5xl flex justify-center'>this  is my display page</h1>
        <div className="flex justify-between items-center">
        <Product selectedProduct={selectedProduct} pdtName="Men Flip Floops"/>
        <Product selectedProduct={selectedProduct} pdtName="Men Slippers"/>
        <Product selectedProduct={selectedProduct} pdtName="Athleo Bullets"/>
        </div>
        <hr/>
    </div>
</>
  )
}

export default Display
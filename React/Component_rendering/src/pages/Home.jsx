import Product from "../components/product";
import Register from "../components/Register";
const Home=()=>{
    function selectedProduct(productName){
        console.log(productName);
    }
    return (
        <>
        <div>Home</div>
        <Product selectedProduct={selectedProduct} pdtName="Laptop"/>
        <Product selectedProduct={selectedProduct} pdtName="Mobile"/>
        
        </>
    );
};
export default Home;
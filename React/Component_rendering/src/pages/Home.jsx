import Product from "../components/product";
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
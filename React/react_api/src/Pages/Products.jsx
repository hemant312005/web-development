import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";
import Productcard from "../component/Productcard";
const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center ">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
        <div className="w-full h-[90vh] grid grid-cols-3 gap-5">
         {products.map((item) => (
  <Productcard key={item.id} item={item} />
))}
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
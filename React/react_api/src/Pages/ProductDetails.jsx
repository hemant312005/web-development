import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AiOutlineLoading } from "react-icons/ai";
import { FaRegStar, FaStar } from "react-icons/fa";
import { VscErrorCompact } from "react-icons/vsc";
import api from "../config/AxiosConfig";

const ProductDetails = () => {
  const productId = useParams().id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCurrentRequest = true;

    const fetchProductDetails = async () => {
      setLoading(true);
      setError(null);
      setProduct(null);

      try {
        const response = await api.get(`/products/${productId}`);
        if (isCurrentRequest) {
          setProduct(response.data);
        }
      } catch (requestError) {
        if (isCurrentRequest) {
          setError(requestError.message);
        }
      } finally {
        if (isCurrentRequest) {
          setLoading(false);
        }
      }
    };

    fetchProductDetails();

    return () => {
      isCurrentRequest = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <AiOutlineLoading
          aria-label="Loading product details"
          className="animate-spin text-5xl text-green-600"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-5 text-center">
        <VscErrorCompact className="text-5xl text-red-500" />
        <p className="text-lg font-medium">Unable to load this product</p>
        <p className="text-gray-600">{error}</p>
        <Link className="mt-2 text-green-700 underline" to="/products">
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <p className="text-lg font-medium">Product not found</p>
        <Link className="text-green-700 underline" to="/products">
          Back to products
        </Link>
      </div>
    );
  }

  const rating = Number(product.rating?.rate);
  const hasRating = Number.isFinite(rating) && rating >= 0;
  const filledStars = hasRating ? Math.min(5, Math.round(rating)) : 0;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <Link
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
        to="/products"
      >
        <span aria-hidden="true">&larr;</span> Back to products
      </Link>

      <article className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center bg-gray-50 p-8 md\:min-h-[32rem]">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 w-full object-contain"
          />
        </div>

        <div className="flex flex-col p-6 sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-700">
            {product.category}
          </p>
          <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
            {product.title}
          </h1>

          <div
            className="mt-5 flex flex-wrap items-center gap-2"
            aria-label={
              hasRating
                ? `Rated ${rating} out of 5`
                : "This product has no rating"
            }
          >
            <div className="flex text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) =>
                index < filledStars ? (
                  <FaStar key={index} />
                ) : (
                  <FaRegStar key={index} />
                ),
              )}
            </div>
            {hasRating ? (
              <span className="text-sm text-gray-600">
                {rating.toFixed(1)} out of 5
                {Number.isFinite(Number(product.rating?.count)) &&
                  ` (${product.rating.count} reviews)`}
              </span>
            ) : (
              <span className="text-sm text-gray-600">No ratings yet</span>
            )}
          </div>

          <p className="mt-6 text-3xl font-bold text-gray-900">
            ₹ {(Number(product.price) * 100).toFixed(2)}
          </p>

          <section className="mt-8 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-900">Description</h2>
            <p className="mt-3 leading-7 text-gray-600">
              {product.description ||
                "No description is available for this product."}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
};

export default ProductDetails;
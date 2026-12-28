import { useState } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import api from "../../config/AxiosConfig";

const ProductDeleteModal = ({ isOpen, onClose, product, onDeleted }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!product) return;

    setLoading(true);
    setError("");

    try {
      await api.delete(`/products/${product.id}`);
      onDeleted?.(product.id);
      alert("Product Deleted Successfully");
      onClose();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-\[420px\] max-w-[calc(100%-2rem)] rounded bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-xl">Delete Product</h2>
          <IoMdCloseCircleOutline
            className="text-2xl hover:cursor-pointer hover:text-red-500"
            onClick={onClose}
          />
        </div>

        <div className="flex flex-col gap-5 p-5">
          <p className="text-gray-700">
            Are you sure you want to delete{" "}
            <span className="font-semibold">{product?.title}</span>?
          </p>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="rounded bg-gray-300 px-5 py-3 hover:bg-gray-400 disabled:cursor-not-allowed"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded bg-red-400 px-5 py-3 hover:bg-red-500 disabled:cursor-not-allowed"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDeleteModal;
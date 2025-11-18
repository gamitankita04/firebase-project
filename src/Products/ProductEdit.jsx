import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../../Firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const ProductEdit = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const navigate = useNavigate();

  // Load product data
  const loadProduct = async () => {
    const ref = doc(db, "products", id);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      setProduct(snap.data());
    }
  };

  useEffect(() => {
    loadProduct();
  }, []);

  // Handle input update
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // Update Product
  const handleUpdate = async () => {
    try {
      await updateDoc(doc(db, "products", id), product);
      alert("Product updated!");
      navigate("/products");
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

      <input
        type="text"
        name="pname"
        value={product.pname || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="number"
        name="price"
        value={product.price || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="text"
        name="image"
        value={product.image || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="text"
        name="description"
        value={product.description || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <button
        onClick={handleUpdate}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Update
      </button>
    </div>
  );
};

export default ProductEdit;

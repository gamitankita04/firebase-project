import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firebase";
import { useNavigate } from "react-router-dom";

const ProductIndex = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, "products"));

      const proList = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      setProducts(proList);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteDoc(doc(db, "products", id));
      alert("Product deleted successfully!");
      fetchProducts(); // reload data
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="p-8">
      
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>

        <button
          onClick={() => navigate("/add")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
           Add Product
        </button>
      </div>

      {/* Table */}
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td className="p-2 border">{p.pname}</td>
              <td className="p-2 border">{p.price}</td>
              <td className="p-2 border">
                <img src={p.image} className="w-20 h-20 object-cover" />
              </td>
              <td className="p-2 border">{p.description}</td>

              {/* ACTION BUTTONS */}
              <td className="p-2 border space-x-2 flex">
                <button
                  onClick={() => navigate(`/product-edit/${p.id}`)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ProductIndex;

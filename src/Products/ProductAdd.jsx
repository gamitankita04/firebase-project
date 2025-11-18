import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../Firebase";

const ProductAdd = () => {
  const [product, setProduct] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });
  };

  const handlepp = async () => {
    console.log(product);
     try {
           
            const proAdd = await addDoc(collection(db,"products"),product);
            alert("data successfully addedd:",proAdd.id);
            navigate('/products');
            
            
        } catch (error) {
            console.error("Error adding document: ", error);
        }
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Product</h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Product Name"
          name="pname"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          placeholder="Price"
          name="price"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          placeholder="Image URL"
          name="image"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          placeholder="Description"
          name="description"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="button"
          onClick={handlepp}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default ProductAdd;

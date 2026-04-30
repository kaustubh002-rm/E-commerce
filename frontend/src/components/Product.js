import React, { useEffect, useState } from "react";
import API from "../api";
import "./Product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await API.get("/");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/", form);
    }

    setForm({ name: "", price: "", description: "" });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await API.delete(`/${id}`);
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
  };

  return (
    <div className="container">
      <h2>E-Commerce</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <ul>
        {products.map((p) => (
          <li key={p._id}>
            <div>
              <strong>{p.name}</strong> - ₹{p.price}
              <p>{p.description}</p>
            </div>

            <div className="actions">
              <button className="edit-btn" onClick={() => handleEdit(p)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => handleDelete(p._id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Product;
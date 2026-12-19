import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./Dashboard.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("MEN'S SHIRTS");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [description, setDescription] = useState("");
  const [sizes, setSizes] = useState("");
  const [colors, setColors] = useState("");
  const [availability, setAvailability] = useState("IN STOCK");
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      alert("Products loading error: " + error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // AUTOMATIC STATISTICS
  const totalProducts = products.length;

  const shirtsCount = products.filter(
    (p) => p.category === "MEN'S SHIRTS"
  ).length;

  const tshirtsCount = products.filter(
    (p) => p.category === "MEN'S T-SHIRTS"
  ).length;

  const outOfStock = products.filter(
    (p) => p.availability === "OUT OF STOCK"
  ).length;

  const resetForm = () => {
    setName("");
    setCategory("MEN'S SHIRTS");
    setPrice("");
    setImage("");
    setImageFile(null);
    setDescription("");
    setSizes("");
    setColors("");
    setAvailability("IN STOCK");
    setEditingId(null);
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price) {
      alert("Please enter product name and price.");
      return;
    }

    setSaving(true);

    let imageUrl = image;

    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) {
        alert("Please select a valid image.");
        setSaving(false);
        return;
      }

      if (imageFile.size > 5 * 1024 * 1024) {
        alert("Image must be smaller than 5 MB.");
        setSaving(false);
        return;
      }

      const extension =
        imageFile.name.split(".").pop()?.toLowerCase() || "jpg";

      const filePath = `products/${crypto.randomUUID()}.${extension}`;

      const { data: uploadData, error: uploadError } =
        await supabase.storage
          .from("product-images")
          .upload(filePath, imageFile);

      if (uploadError) {
        alert("Photo upload error: " + uploadError.message);
        setSaving(false);
        return;
      }

      const { data: publicData } = supabase.storage
        .from("product-images")
        .getPublicUrl(uploadData.path);

      imageUrl = publicData.publicUrl;
    }

    const productData = {
      name: name.trim(),
      category,
      price: Number(price),
      image: imageUrl,
      description,
      sizes,
      colors,
      availability,
    };

    let error;

    if (editingId !== null) {
      const result = await supabase
        .from("products")
        .update(productData)
        .eq("id", editingId);

      error = result.error;
    } else {
      const result = await supabase
        .from("products")
        .insert([productData]);

      error = result.error;
    }

    setSaving(false);

    if (error) {
      alert("Error: " + error.message);
      return;
    }

    alert(
      editingId !== null
        ? "Product updated successfully!"
        : "Product added successfully!"
    );

    resetForm();
    fetchProducts();
  };

  const editProduct = (product) => {
    setName(product.name || "");
    setCategory(product.category || "MEN'S SHIRTS");
    setPrice(product.price ?? "");
    setImage(product.image || "");
    setImageFile(null);
    setDescription(product.description || "");
    setSizes(product.sizes || "");
    setColors(product.colors || "");
    setAvailability(product.availability || "IN STOCK");
    setEditingId(product.id);

    document.getElementById("add-product")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Delete error: " + error.message);
      return;
    }

    alert("Product deleted successfully!");
    fetchProducts();
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Logout error: " + error.message);
      return;
    }

    window.location.href = "/admin";
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="sidebar-brand">
          <h2>
            BLACK<span>THROWN</span>
          </h2>
          <p>WHOLESALE ADMIN</p>
        </div>

        <nav className="sidebar-nav">

          <a href="#overview" onClick={closeSidebar}>
            <span>▣</span> Dashboard
          </a>

          <a href="#add-product" onClick={closeSidebar}>
            <span>＋</span> Add New Product
          </a>

          <a href="#all-products" onClick={closeSidebar}>
            <span>▤</span> All Products
          </a>

          <a href="/" target="_blank" rel="noreferrer">
            <span>↗</span> Open Website
          </a>

        </nav>

        <button
          type="button"
          className="sidebar-logout"
          onClick={logout}
        >
          LOGOUT
        </button>

      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* MAIN DASHBOARD */}

      <div className="dashboard-main">

        <header className="dashboard-topbar">

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <h1>
            OWNER <span>DASHBOARD</span>
          </h1>

          <a href="/" target="_blank" rel="noreferrer">
            VIEW WEBSITE ↗
          </a>

        </header>

        <main className="dashboard-content">

          <section id="overview" className="dashboard-overview">

            <h2>Dashboard Overview</h2>
            <p>Welcome to BLACKTHROWN management panel.</p>

            {/* AUTOMATIC STATISTICS CARDS */}

            <div className="stats-grid">

              <div className="stat-card">
                <p>TOTAL PRODUCTS</p>
                <h3>{totalProducts}</h3>
                <span>All listed products</span>
              </div>

              <div className="stat-card">
                <p>MEN'S SHIRTS</p>
                <h3>{shirtsCount}</h3>
                <span>Shirts available in catalog</span>
              </div>

              <div className="stat-card">
                <p>MEN'S T-SHIRTS</p>
                <h3>{tshirtsCount}</h3>
                <span>T-shirts in catalog</span>
              </div>

              <div className="stat-card">
                <p>OUT OF STOCK</p>
                <h3>{outOfStock}</h3>
                <span>Products unavailable</span>
              </div>

            </div>

          </section>

          {/* ADD / EDIT PRODUCT */}

          <section
            id="add-product"
            className="product-form-section"
          >

            <h3>
              {editingId !== null ? "EDIT PRODUCT" : "ADD NEW PRODUCT"}
            </h3>

            <form onSubmit={addProduct} className="product-form">

              <label>PRODUCT NAME</label>
              <input
                type="text"
                placeholder="Enter product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>CATEGORY</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="MEN'S SHIRTS">MEN'S SHIRTS</option>
                <option value="MEN'S T-SHIRTS">MEN'S T-SHIRTS</option>
              </select>

              <label>PRICE</label>
              <input
                type="number"
                placeholder="Enter price"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />

              <label>UPLOAD PRODUCT PHOTO</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setImageFile(e.target.files?.[0] || null);
                }}
              />

              {imageFile && (
                <div className="photo-preview">
                  <p>Selected Photo: {imageFile.name}</p>
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Selected product"
                    width="150"
                  />
                </div>
              )}

              {!imageFile && image && (
                <div className="photo-preview">
                  <p>Current Product Photo</p>
                  <img
                    src={image}
                    alt="Current product"
                    width="150"
                  />
                </div>
              )}

              <label>DESCRIPTION</label>
              <textarea
                placeholder="Enter product description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label>SIZES</label>
              <input
                type="text"
                placeholder="Example: M, L, XL, XXL"
                value={sizes}
                onChange={(e) => setSizes(e.target.value)}
              />

              <label>COLORS</label>
              <input
                type="text"
                placeholder="Enter available colors"
                value={colors}
                onChange={(e) => setColors(e.target.value)}
              />

              <label>AVAILABILITY</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              >
                <option value="IN STOCK">IN STOCK</option>
                <option value="OUT OF STOCK">OUT OF STOCK</option>
              </select>

              <button type="submit" disabled={saving}>
                {saving
                  ? "PLEASE WAIT..."
                  : editingId !== null
                  ? "UPDATE PRODUCT"
                  : "ADD PRODUCT"}
              </button>

              {editingId !== null && (
                <button type="button" onClick={resetForm}>
                  CANCEL EDIT
                </button>
              )}

            </form>

          </section>

          {/* ALL PRODUCTS */}

          <section
            id="all-products"
            className="products-list"
          >

            <h3>ALL PRODUCTS ({products.length})</h3>

            {loading ? (
              <p>Loading products...</p>
            ) : products.length === 0 ? (
              <p>No products added yet.</p>
            ) : (

              <div className="products-grid">

                {products.map((product) => (

                  <div className="product-card" key={product.id}>

                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                      />
                    )}

                    <h3>{product.name}</h3>

                    <p>Category: {product.category}</p>
                    <p>Price: ₹{product.price}</p>
                    <p>Sizes: {product.sizes}</p>
                    <p>Colors: {product.colors}</p>
                    <p>Status: {product.availability}</p>

                    <button
                      type="button"
                      onClick={() => editProduct(product)}
                    >
                      EDIT
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteProduct(product.id)}
                    >
                      DELETE
                    </button>

                  </div>

                ))}

              </div>

            )}

          </section>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
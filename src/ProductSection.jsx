import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";

function getProductImage(image) {
  if (!image) return "";

  const value = image.trim();

  if (
    value.startsWith("https://") ||
    value.startsWith("http://")
  ) {
    return value;
  }

  const imagePath = value.startsWith("/")
    ? value.slice(1)
    : value;

  return supabase.storage
    .from("product-images")
    .getPublicUrl(imagePath).data.publicUrl;
}

function ProductSection({ category, id }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category", category)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Product loading error:", error);
        setError("Products could not be loaded.");
        setProducts([]);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    loadProducts();
  }, [category]);

  const filteredProducts = products
    .filter((product) =>
      (product.name || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "low") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  const openProduct = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };

  const getWhatsAppLink = (product, selectedQuantity) => {
    const message =
      `Hello BLACKTHROWN, I am interested in ${product.name}. ` +
      `Category: ${product.category}. ` +
      `Quantity: ${selectedQuantity}. ` +
      `Please share wholesale details.`;

    return `https://wa.me/919373267726?text=${encodeURIComponent(message)}`;
  };

  const renderProductImage = (product, popup = false) => {
    const imageUrl = getProductImage(product.image);

    if (!imageUrl) return null;

    return (
      <img
        src={imageUrl}
        alt={product.name}
        className={popup ? "" : "product-image"}
        onError={(event) => {
          console.error("Image loading failed:", imageUrl);
          event.currentTarget.style.display = "none";
        }}
      />
    );
  };

  return (
    <section className="collections" id={id}>
      <div className="section-heading">
        <p className="eyebrow">BLACKTHROWN COLLECTION</p>
        <h2>{category}</h2>
      </div>

      <div className="product-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="collection-grid">
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="collection-card" key={product.id}>
              {renderProductImage(product)}

              <div className="card-info">
                <h3>{product.name}</h3>

                <p>Wholesale Price: ₹{product.price}</p>

                <p
                  className={
                    (product.availability || "IN STOCK") === "IN STOCK"
                      ? "stock-available"
                      : "stock-unavailable"
                  }
                >
                  {product.availability || "IN STOCK"}
                </p>

                <button
                  className="gold-button"
                  onClick={() => openProduct(product)}
                >
                  VIEW DETAILS
                </button>

                <a
                  href={getWhatsAppLink(product, 1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-button"
                >
                  ENQUIRE ON WHATSAPP
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedProduct && (
        <div
          className="product-popup"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-popup-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-popup"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            {renderProductImage(selectedProduct, true)}

            <h2>{selectedProduct.name}</h2>

            <p>Category: {selectedProduct.category}</p>

            <p>
              {selectedProduct.description ||
                "No description available."}
            </p>

            <p>
              Available Sizes: {selectedProduct.sizes || "Contact us"}
            </p>

            <p>
              Available Colours: {selectedProduct.colors || "Contact us"}
            </p>

            <h3>Wholesale Price: ₹{selectedProduct.price}</h3>

            <p
              className={
                (selectedProduct.availability || "IN STOCK") === "IN STOCK"
                  ? "stock-available"
                  : "stock-unavailable"
              }
            >
              {selectedProduct.availability || "IN STOCK"}
            </p>

            {(selectedProduct.availability || "IN STOCK") === "IN STOCK" ? (
              <>
                <div className="quantity-box">
                  <label htmlFor="product-quantity">
                    Select Quantity:
                  </label>

                  <input
                    id="product-quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value)))
                    }
                  />
                </div>

                <a
                  href={getWhatsAppLink(selectedProduct, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-button"
                >
                  ENQUIRE NOW
                </a>
              </>
            ) : (
              <p>This product is currently unavailable.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductSection;
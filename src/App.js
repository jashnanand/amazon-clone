function App() {
  const products = [
    {
      name: "Gaming Laptop",
      price: "₹74,999",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    },
    {
      name: "Wireless Headphones",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      name: "iPhone 15",
      price: "₹89,999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      name: "Smart Watch",
      price: "₹4,499",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      name: "Gaming Keyboard",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
    },
    {
      name: "DSLR Camera",
      price: "₹54,999",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    },
  ];

  return (
    <div style={styles.body}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>AmazonX</h1>

        <input
          type="text"
          placeholder="🔍 Search products"
          style={styles.search}
        />

        <div style={styles.navRight}>
          <p style={styles.link}>Orders</p>
          <p style={styles.link}>Account</p>

          <button style={styles.cartBtn}>🛒 Cart</button>
        </div>
      </nav>

      {/* CATEGORY BAR */}
      <div style={styles.categoryBar}>
        <button style={styles.categoryBtn}>Electronics</button>
        <button style={styles.categoryBtn}>Mobiles</button>
        <button style={styles.categoryBtn}>Fashion</button>
        <button style={styles.categoryBtn}>Gaming</button>
        <button style={styles.categoryBtn}>Accessories</button>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <div style={styles.overlay}>
          <h1 style={styles.heroTitle}>Mega Summer Sale</h1>

          <p style={styles.heroText}>
            Up to 70% OFF on Electronics & Gadgets
          </p>

          <button style={styles.shopBtn}>Shop Now</button>
        </div>
      </div>

      {/* PRODUCTS */}
      <h1 style={styles.heading}>Trending Deals</h1>

      <div style={styles.products}>
        {products.map((item, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <p style={styles.sale}>20% OFF</p>

            <img src={item.image} alt="" style={styles.image} />

            <div style={styles.cardContent}>
              <h3>{item.name}</h3>

              <p style={styles.price}>{item.price}</p>

              <button style={styles.buyBtn}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div>
          <h3>Get to Know Us</h3>
          <p>About</p>
          <p>Careers</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Connect</h3>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>Facebook</p>
        </div>

        <div>
          <h3>Help</h3>
          <p>Support</p>
          <p>Returns</p>
          <p>FAQ</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: "Arial",
    backgroundColor: "#eaeded",
  },

  navbar: {
    backgroundColor: "#131921",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  logo: {
    color: "#ff9900",
  },

  search: {
    width: "40%",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
    fontSize: "15px",
  },

  navRight: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  link: {
    cursor: "pointer",
  },

  cartBtn: {
    backgroundColor: "#febd69",
    border: "none",
    padding: "10px 18px",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  categoryBar: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    padding: "15px",
    backgroundColor: "#232f3e",
    flexWrap: "wrap",
  },

  categoryBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "20px",
    backgroundColor: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  hero: {
    height: "450px",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1522199710521-72d69614c702')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    color: "white",
  },

  heroTitle: {
    fontSize: "55px",
    marginBottom: "15px",
  },

  heroText: {
    fontSize: "22px",
    marginBottom: "20px",
  },

  shopBtn: {
    backgroundColor: "#ff9900",
    border: "none",
    padding: "14px 28px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },

  heading: {
    textAlign: "center",
    marginTop: "40px",
    marginBottom: "20px",
    fontSize: "40px",
  },

  products: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "25px",
    padding: "20px",
  },

  card: {
    width: "280px",
    backgroundColor: "white",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },

  sale: {
    backgroundColor: "red",
    color: "white",
    width: "90px",
    textAlign: "center",
    padding: "5px",
    borderRadius: "0 0 10px 0",
    position: "absolute",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  cardContent: {
    padding: "20px",
    textAlign: "center",
  },

  price: {
    color: "green",
    fontSize: "20px",
    fontWeight: "bold",
  },

  buyBtn: {
    backgroundColor: "#ffd814",
    border: "none",
    padding: "12px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px",
  },

  footer: {
    backgroundColor: "#131921",
    color: "white",
    display: "flex",
    justifyContent: "space-around",
    padding: "40px",
    marginTop: "50px",
    flexWrap: "wrap",
  },
};

export default App;
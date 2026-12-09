
function Services() {
  const products = [
    {
      name: "Смартфондар",
      price: "150 000 ₸",
      icon: "📱"
    },
    {
      name: "Ноутбуктер",
      price: "350 000 ₸",
      icon: "💻"
    },
    {
      name: "Құлаққаптар",
      price: "25 000 ₸",
      icon: "🎧"
    },
    {
      name: "Смарт сағаттар",
      price: "45 000 ₸",
      icon: "⌚"
    }
  ];

  return (
    <section className="services" id="services">
      <h2>Біздің тауарлар</h2>

      <div className="products">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="product-icon">{product.icon}</div>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button onClick={() => alert(product.name + " таңдалды!")}>
              Таңдау
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;

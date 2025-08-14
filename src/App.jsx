import ProductCard from "./productcard";

export default function App() {
  const products = [
    {
      image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6383/6383117cv22d.jpg",
      name: "Beats by Dr. Dre Studio3 Wireless Headphones",
      price: 99.99,
      description: "Noise-cancelling over-ear headphones."
    },
    {
      image: "https://www.apple.com/newsroom/images/product/watch/standard/Apple_watch-series7_hero_09142021_big.jpg.large.jpg",
      name: "Apple reveals Apple Watch Series 7",
      price: 149.99,
      description: "Track your fitness and stay connected."
    },
    {
      image: "https://i5.walmartimages.com/asr/e78ae15a-cb59-4364-b84a-3f17f40fe616.9b17bbe20e3fbeb8589a3562940bfdc0.jpeg",
      name: "Bose SoundLink Flex Wireless Waterproof Portable Speaker",
      price: 59.99,
      description: "Portable speaker with rich sound."
    },
    {
      image: "https://www.myclaw.in/wp-content/uploads/2020/12/1-2.jpg",
      name: "Claw Laptop Stand",
      price: 29.99,
      description: "Ergonomic stand for better posture."
    },
    {
      image: "https://www.bhphotovideo.com/images/images2500x2500/logitech_910_005790_g203_lightsync_gaming_mouse_1574402.jpg",
      name: "logitech G203 Lightsync Gaming Mouse",
      price: 39.99,
      description: "Precision mouse for gamers."
    },
    {
      image: "https://cpimg.tistatic.com/08522122/b/4/Redragon-Dragon-Born-K630-60-Percent-RGB-Wired-Mechanical-Keyboard.jpg",
      name: "Red Dragon Born K360 60% Mechanical Keyboard",
      price: 89.99,
      description: "Tactile keys for better typing."
    }
  ];

  return (
    <div className="app">
      {/* Header */}
      <header className="header:">
        <h1>Asi Techno Shop</h1>
      </header>

      {/* Product Cards */}
    <div style={styles.container}>
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    padding: "20px",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh"
  }
};

import ProductsPage from "./products/page";
import styles from "./page.module.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Top banner */}
      <div className="bg-dark text-white text-center py-1">
        Sign up and get 20% off to your first order.{" "}
        <a href="#" className="text-warning text-decoration-underline">
          Sign Up Now
        </a>
      </div>
      <main className={styles.main}>
        <Navbar />
        <ProductsPage />
      </main>
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}

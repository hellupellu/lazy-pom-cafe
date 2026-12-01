import { useState } from "react";
import "./Menu.css";

function Menu() {
  const [activeMenu, setActiveMenu] = useState("human");

  return (
    <section className="menu-page" id="menu">
      <h2 className="menu-title">Our Menu</h2>

      <div className="menu-switch">
        <button
          className={activeMenu === "human" ? "active" : ""}
          onClick={() => setActiveMenu("human")}
        >
          Human
        </button>

        <button
          className={activeMenu === "dog" ? "active" : ""}
          onClick={() => setActiveMenu("dog")}
        >
          Dog
        </button>
      </div>

      {activeMenu === "human" && (
        <>
          <section className="menu-section">
            <div className="menu-text">
              <h2>Food</h2>

              <div className="menu-item">
                <h3>Food #1</h3>
                <p>Our delicious daily food selection.</p>
              </div>

              <div className="menu-item">
                <h3>Food #2</h3>
                <p>Fresh and tasty food made with love.</p>
              </div>
            </div>

            <img
              className="menu-image"
              src="/foccaccias.jpg"
              alt="Cafe breads"
            />
          </section>

          <section className="menu-section reverse">
            <div className="menu-text">
              <h2>Drinks</h2>

              <div className="menu-item">
                <h3>Drink #1</h3>
                <p>Refreshing drinks for every moment.</p>
              </div>

              <div className="menu-item">
                <h3>Drink #2</h3>
                <p>Enjoy our selection of coffee and other drinks.</p>
              </div>
            </div>

            <img className="menu-image" src="/drinks.jpg" alt="Cafe drinks" />
          </section>
        </>
      )}

      {activeMenu === "dog" && (
        <section className="menu-section">
          <div className="menu-text">
            <h2>Treats</h2>

            <div className="menu-item">
              <h3>Treat #1</h3>
              <p>A little tasty treat for your furry friend.</p>
            </div>

            <div className="menu-item">
              <h3>Treat #2</h3>
              <p>Something special for your best friend.</p>
            </div>
          </div>

          <img className="menu-image" src="/pupcup.jpg" alt="Dog treats" />
        </section>
      )}
    </section>
  );
}

export default Menu;

import React from "react";
import UrunCard from "./UrunCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <UrunCard
        ad="Laptop"
        fiyat={15000}
        stokAdedi={5}
        kategori="Elektronik"
      />

      <UrunCard
        ad="Kulaklık"
        fiyat={500}
        stokAdedi={0}
        kategori="Aksesuar"
      />

      <UrunCard
        ad="Telefon"
        fiyat={12000}
        stokAdedi={3}
        kategori="Elektronik"
      />
    </div>
  );
}

export default App;
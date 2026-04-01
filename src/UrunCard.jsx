import React from "react";
import "./App.css";

function UrunCard({ ad, fiyat, stokAdedi, kategori }) {
  const stoktaYok = stokAdedi === 0;

  return (
    <div className={`card ${stoktaYok ? "out-of-stock" : ""}`}>
      <h2>{ad}</h2>
      <p>Kategori: {kategori}</p>

      {!stoktaYok && <p className="price">Fiyat: {fiyat} TL</p>}

      {stoktaYok && (
        <p className="stock-warning">BU ÜRÜN TÜKENDİ</p>
      )}
    </div>
  );
}

export default UrunCard;
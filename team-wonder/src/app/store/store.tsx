"use client";
import { useState, useEffect } from "react";
import { Armor, useCart } from "../CartContext";

interface Product extends Armor {
  id: number;            // รวม id ของ armor_id หรือ helmet_id ไว้ที่เดียว
  type: "armor" | "helmet"; // กำหนดประเภทสินค้า
  brand_name: string;
  category_name: string;
  image_url: string;
}

export default function Storepage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const { addItem } = useCart();

  useEffect(() => {
    // ดึงข้อมูล armors
    const fetchArmors = fetch("http://localhost/team_wonder/api/get_armors.php")
      .then((res) => res.json());

    // ดึงข้อมูล helmets
    const fetchHelmets = fetch("http://localhost/crye/api/get_helmets.php")
      .then((res) => res.json());

    Promise.all([fetchArmors, fetchHelmets])
      .then(([armorsData, helmetsData]) => {
        // แปลง armors data
        const armors: Product[] = armorsData.map((a: any) => ({
          ...a,
          id: a.armor_id,
          type: "armor",
          image_url: a.image_url || "", // กรณีไม่มีรูป
        }));

        // แปลง helmets data
        const helmets: Product[] = helmetsData.map((h: any) => ({
          ...h,
          id: h.helmet_id,
          type: "helmet",
          image_url: h.image_url || "",
          armor_id: h.helmet_id, // เพื่อใช้กับ addItem ที่คาด armor_id
        }));

        // รวมกัน
        setProducts([...armors, ...helmets]);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  // ดึง brand/category ทั้งหมดจากทั้งสองประเภทรวมกัน
  const brands = Array.from(new Set(products.map((p) => p.brand_name)));
  const categories = Array.from(new Set(products.map((p) => p.category_name)));

  // กรองสินค้า
  const filteredProducts = products.filter((p) => {
    return (
      (selectedBrand === "" || p.brand_name === selectedBrand) &&
      (selectedCategory === "" || p.category_name === selectedCategory)
    );
  });

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Store</h1>

      {/* ฟิลเตอร์ */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          className="select select-bordered"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          className="select select-bordered"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => (
          <div
            key={`${p.type}-${p.id}`} // key ที่ไม่ซ้ำกัน
            className="card bg-base-100 shadow-md rounded-lg overflow-hidden flex flex-col h-full"
          >
            <figure className="relative h-80 w-full overflow-hidden">
              <img
                src={p.image_url || "/default-image.png"}
                alt={p.name}
                className="absolute top-0 left-0 w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
              />
            </figure>

            <div className="card-body flex flex-col flex-grow p-4">
              <h2 className="card-title text-lg font-semibold mb-2">{p.name}</h2>
              <p className="text-sm text-gray-600 mb-1">Brand: {p.brand_name}</p>
              <p className="text-sm text-gray-600 mb-2">Category: {p.category_name}</p>
              <p className="text-sm flex-grow">{p.description}</p>
              <p className="font-bold mb-2">${p.price ? Number(p.price).toFixed(2) : "0.00"}</p>
              <div className="card-actions mt-4 justify-end">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    // ส่งข้อมูลให้ addItem
                    addItem({
                      ...p,
                      armor_id: p.id, // แปลง id กลับเป็น armor_id เพื่อใช้ใน context
                      price: Number(p.price),
                      brand_id: Number(p.brand_id),
                      category_id: Number(p.category_id),
                      image_url: p.image_url || "",
                    });
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

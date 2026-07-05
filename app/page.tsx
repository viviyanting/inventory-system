"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState<any[]>([]);

  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  const addItem = async () => {
    await fetch("/api/items", {
      method: "POST",
    });

    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>盤點系統</h1>

      <button onClick={addItem}>
        + 新增一筆測試資料
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - {item.quantity}
          </li>
        ))}
      </ul>
    </main>
  );
}

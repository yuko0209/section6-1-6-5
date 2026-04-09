"use client";

import { useEffect, useState } from "react";

type Achievement = {
  id: number;
  title: string;
  createdAt: string;
};

export default function AchievementsForm() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/achievements");
      const data = await res.json();
      setItems(data);
    };
    fetchData();
  }, []);

  const addItem = async () => {
    if (!newTitle) return;

    const res = await fetch("/api/achievements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });

    const created: Achievement = await res.json();
    setItems([created, ...items]);
    setNewTitle("");
  };

  const deleteItem = async (id: number) => {
    await fetch("/api/achievements", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="mt-10 text-white">
      <h2 className="text-2xl font-bold mb-4">Achievements（実績）</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-600"
          placeholder="新しい実績を入力"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button
          onClick={addItem}
          className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded"
        >
          追加
        </button>
      </div>

<ul className="space-y-4 leading-relaxed">
  {items.map((item) => (
    <li
      key={item.id}
      className="flex justify-between items-start bg-gray-800 p-4 rounded"
    >
      <span className="text-gray-200">{item.title}</span>
      <button
        onClick={() => deleteItem(item.id)}
        className="text-red-400 hover:text-red-600"
      >
        削除
      </button>
    </li>
  ))}
</ul>

    </div>
  );
}

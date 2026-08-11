"use client";

import { useEffect, useState } from "react";

type Work = {
  id: number;
  title: string;
  detail: string | null;
  createdAt: string;
};

export default function WorksForm() {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [items, setItems] = useState<Work[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/works");
      const data = await res.json();
      setItems(data);
    };
    fetchData();
  }, []);

  const addWork = async () => {
    if (!title) return;

    const res = await fetch("/api/works", {
      method: "POST",
      body: JSON.stringify({ title, detail }),
    });

    const newItem: Work = await res.json();
    setItems([newItem, ...items]);
    setTitle("");
    setDetail("");
  };

  const deleteWork = async (id: number) => {
    await fetch("/api/works", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-2">Works</h2>

      <div className="flex flex-col gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="制作物のタイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* 1行目が概要、2行目以降は担当や技術などの補足として表示される */}
        <textarea
          className="border p-2 rounded w-full"
          rows={4}
          placeholder={"1行目：概要\n2行目以降：担当・技術などの補足"}
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />
        <button
          onClick={addWork}
          className="bg-blue-500 text-white px-4 py-2 rounded self-start"
        >
          追加
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between items-start gap-4">
            <div>
              <p className="font-medium">{item.title}</p>
              {item.detail && (
                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {item.detail}
                </p>
              )}
            </div>
            <button
              onClick={() => deleteWork(item.id)}
              className="text-red-500 shrink-0"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

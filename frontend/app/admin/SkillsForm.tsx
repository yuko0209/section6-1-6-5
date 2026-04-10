"use client";

import { useEffect, useState } from "react";

type Skill = {
  id: number;
  name: string;
  createdAt: string;
};

export default function SkillsForm() {
  const [name, setName] = useState("");
  const [items, setItems] = useState<Skill[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/skills");
      const data = await res.json();
      setItems(data);
    };
    fetchData();
  }, []);

  const addSkill = async () => {
    if (!name) return;

    const res = await fetch("/api/skills", {
      method: "POST",
      body: JSON.stringify({ name }),
    });

    const newItem: Skill = await res.json();
    setItems([newItem, ...items]);
    setName("");
  };

  const deleteSkill = async (id: number) => {
    await fetch("/api/skills", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-2">Skills</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="スキル名を入力"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={addSkill}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          追加
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between items-center">
            <span>{item.name}</span>
            <button
              onClick={() => deleteSkill(item.id)}
              className="text-red-500"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

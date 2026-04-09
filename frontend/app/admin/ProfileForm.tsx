"use client";

import { useState, useEffect } from "react";

export default function ProfileForm() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("/api/profile");
      const data = await res.json();
      setName(data.name || "");
      setTitle(data.title || "");
      setBio(data.bio || "");
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, title, bio }),
    });

    setLoading(false);

    if (res.ok) {
      setMessage("保存しました！");
    } else {
      setMessage("保存に失敗しました…");
    }
  };

  return (
    <div className="space-y-4 text-white">
      <div>
        <label className="block mb-1">名前</label>
        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-600"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-1">肩書き</label>
        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-600"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-1">紹介文</label>
        <textarea
          className="w-full p-2 rounded bg-gray-800 border border-gray-600 h-32"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </div>

      <button
        onClick={handleSave}
        disabled={loading}
        className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded"
      >
        {loading ? "保存中…" : "保存する"}
      </button>

      {message && <p className="mt-2">{message}</p>}
    </div>
  );
}

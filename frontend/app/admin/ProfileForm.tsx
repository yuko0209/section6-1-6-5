"use client";
import { useState, useEffect, ChangeEvent } from "react";

export default function ProfileForm() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("/api/profile");
      const data = await res.json();
      setName(data.name || "");
      setTitle(data.title || "");
      setBio(data.bio || "");
      setImageUrl(data.imageUrl || "");
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, title, bio, imageUrl }),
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
      <div>
        <label className="block mb-1">プロフィール画像</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full p-2 rounded bg-gray-800 border border-gray-600"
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

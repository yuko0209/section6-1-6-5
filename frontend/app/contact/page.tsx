export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-light tracking-wide text-gray-900 mb-8">
        お問い合わせ
      </h1>

      <form
        action="https://formspree.io/f/xnjognog"
        method="POST"
        className="flex flex-col gap-4 w-full max-w-md"
      >
        <input
          type="text"
          name="name"
          placeholder="お名前"
          required
          className="border border-gray-300 rounded-md p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="メールアドレス"
          required
          className="border border-gray-300 rounded-md p-3"
        />

        <textarea
          name="message"
          placeholder="お問い合わせ内容"
          required
          className="border border-gray-300 rounded-md p-3"
        />

        <button
          type="submit"
          className="bg-rose-300 text-white py-3 rounded-md hover:bg-rose-400 transition"
        >
          送信
        </button>
      </form>
    </div>
  );
}

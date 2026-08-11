/** 著作権表記のみ。リンク類は About セクションに集約している。 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-100 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 text-center">
        <p className="text-sm text-ink-muted">
          &copy; {new Date().getFullYear()} Yuko Takada
        </p>
      </div>
    </footer>
  );
}

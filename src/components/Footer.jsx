export default function Footer() {
  return (
    <footer className="px-4 py-16 border-t border-paper-dark">
      <div className="max-w-6xl mx-auto text-center">
        {/* 分隔线装饰 */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-px bg-paper-dark" />
          <span className="font-serif text-ink-lighter/40 text-lg">✦</span>
          <div className="w-12 h-px bg-paper-dark" />
        </div>

        <p className="font-serif text-lg text-ink-light mb-3">
          Name Discovery
        </p>
        <p className="font-sans text-sm text-ink-lighter/60 leading-relaxed max-w-md mx-auto mb-6">
          名字数据由 AI 生成，仅供参考。
          <br />
          每个名字的故事都值得被认真对待——
          <br />
          但最终的选择，永远是那个让你感到自在的名字。
        </p>

        <p className="font-sans text-xs text-ink-lighter/40">
          Built with care · 2026
        </p>
      </div>
    </footer>
  );
}
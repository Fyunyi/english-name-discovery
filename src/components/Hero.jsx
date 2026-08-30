import { useState } from 'react';
import PreferencePanel from './PreferencePanel';

export default function Hero({ onSearch, loading }) {
  const [chineseName, setChineseName] = useState('');
  const [preferences, setPreferences] = useState({
    firstLetters: [],
    styles: [],
    connections: [],
    genders: [],
    origins: [],
    lengths: [],
    popularity: [],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!chineseName.trim() || loading) return;
    onSearch(chineseName, preferences);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* 抽象装饰 */}
      <div className="abstract-shape w-64 h-64 bg-accent-rose -top-10 -left-20" />
      <div className="abstract-shape w-48 h-48 bg-accent-gold top-1/3 -right-16" />
      <div className="abstract-shape w-36 h-36 bg-accent-olive bottom-20 left-1/4" />

      {/* 引导语 */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-12">
        <p className="text-ink-lighter font-sans text-sm tracking-widest uppercase mb-6">
          Discover Your Name
        </p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-ink leading-tight mb-6">
          每一个名字
          <br />
          都是一段跨越千年的故事
        </h1>
        <p className="text-ink-lighter font-sans text-lg leading-relaxed max-w-md mx-auto">
          输入你的中文名，让词源学为你找到那个
          <br />
          在另一种语言里，也属于你的名字
        </p>
      </div>

      {/* 输入区 */}
      <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-lg mx-auto space-y-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={chineseName}
            onChange={(e) => setChineseName(e.target.value)}
            placeholder="输入你的中文名"
            className="flex-1 px-6 py-4 bg-white border-2 border-paper-dark rounded-2xl text-ink font-serif text-lg placeholder-ink-lighter/50 focus:outline-none focus:border-accent-gold transition-colors"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !chineseName.trim()}
            className="px-8 py-4 bg-ink text-paper-light font-sans text-sm rounded-2xl hover:bg-ink/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-paper-light/30 border-t-paper-light rounded-full animate-spin" />
                寻找中
              </span>
            ) : (
              '发现名字'
            )}
          </button>
        </div>

        <PreferencePanel preferences={preferences} onChange={setPreferences} />
      </form>

      {/* 底部提示 */}
      <p className="relative z-10 mt-20 text-ink-lighter/50 font-sans text-xs">
        向下滚动，发现更多
      </p>
    </section>
  );
}
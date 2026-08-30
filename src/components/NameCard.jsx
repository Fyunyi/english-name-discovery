import { useState } from 'react';

function speak(name, lang = 'en-US') {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(name);
  utterance.lang = lang;
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function NameCard({ nameData, onClick }) {
  const { name, pronunciation, origin, meaning, popularity, story, tags } = nameData;
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (speaking) return;
    setSpeaking(true);
    speak(name);
    setTimeout(() => setSpeaking(false), 1500);
  };

  const popularityColor = {
    '小众冷门': 'text-accent-sky',
    '不太常见': 'text-accent-olive',
    '适度流行': 'text-accent-gold',
    '经典热门': 'text-accent-rose',
  };

  return (
    <div
      onClick={() => onClick(nameData)}
      className="card-hover bg-white border border-paper-dark rounded-torn-sm p-6 cursor-pointer group relative overflow-hidden"
    >
      {/* 名 + 流行度 */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-serif text-3xl font-semibold text-ink group-hover:text-accent-rose transition-colors">
            {name}
          </h3>
          <button
            onClick={handleSpeak}
            className={`w-7 h-7 flex items-center justify-center rounded-full transition-all ${
              speaking ? 'bg-accent-gold text-white' : 'bg-paper text-ink-lighter/40 hover:bg-paper-dark hover:text-ink'
            }`}
            title="朗读"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          </button>
        </div>
        {popularity && (
          <span className={`font-sans text-xs px-2 py-0.5 rounded-full border ${popularityColor[popularity] || 'text-ink-lighter'} border-current/20 shrink-0`}>
            {popularity}
          </span>
        )}
      </div>
      <p className="font-sans text-sm text-ink-lighter/60 mb-3">{pronunciation}</p>

      {/* 词源精华 */}
      <p className="font-sans text-sm text-ink-light leading-relaxed mb-3 line-clamp-2">
        <span className="text-ink-lighter">来自{origin} </span>
        <span className="italic text-accent-olive">{meaning}</span>
        {story.slice(0, 80)}...
      </p>

      {/* 标签 */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 bg-paper text-ink-lighter font-sans text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* 悬浮提示 */}
      <div className="absolute bottom-3 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="font-sans text-xs text-ink-lighter/50">点击查看更多 →</span>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';

function speak(text, lang = 'en-US') {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function NameDetail({ nameData, onClose }) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (speaking) return;
    setSpeaking(true);
    speak(name);
    setTimeout(() => setSpeaking(false), 1500);
  };
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!nameData) return null;

  const { name, pronunciation, origin, originWord, meaning, story, whyForYou, tags, vibe } = nameData;

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/30 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-content relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white border border-paper-dark rounded-3xl shadow-2xl">
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-paper hover:bg-paper-dark text-ink-lighter hover:text-ink transition-colors z-10 font-sans text-lg"
          aria-label="关闭"
        >
          ×
        </button>

        {/* 内容 */}
        <div className="p-8 md:p-12">
          {/* 名字 */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-serif text-5xl md:text-6xl font-semibold text-ink">
                {name}
              </h2>
              <button
                onClick={handleSpeak}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${
                  speaking ? 'bg-accent-gold text-white' : 'bg-paper text-ink-lighter/40 hover:bg-paper-dark hover:text-ink'
                }`}
                title="朗读"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              </button>
            </div>
            <p className="font-sans text-lg text-ink-lighter/60">{pronunciation}</p>
          </div>

          {/* 为什么适合你 */}
          {whyForYou && (
            <div className="mb-8 p-5 bg-paper rounded-2xl border-l-4 border-accent-gold">
              <p className="font-sans text-sm text-ink-lighter mb-1">为什么适合你</p>
              <p className="font-sans text-ink leading-relaxed">{whyForYou}</p>
            </div>
          )}

          {/* 词源 */}
          <div className="mb-8">
            <h3 className="font-serif text-xl font-medium text-ink mb-4">词源</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="px-4 py-2 bg-paper rounded-xl">
                <p className="font-sans text-xs text-ink-lighter">语言</p>
                <p className="font-serif text-lg text-ink">{origin}</p>
              </div>
              <div className="text-ink-lighter font-serif text-2xl">→</div>
              <div className="px-4 py-2 bg-paper rounded-xl">
                <p className="font-sans text-xs text-ink-lighter">原始词汇</p>
                <p className="font-serif text-lg text-accent-olive italic">{originWord}</p>
              </div>
              <div className="text-ink-lighter font-serif text-2xl">→</div>
              <div className="px-4 py-2 bg-paper rounded-xl">
                <p className="font-sans text-xs text-ink-lighter">含义</p>
                <p className="font-serif text-lg text-ink">{meaning}</p>
              </div>
            </div>
          </div>

          {/* 故事 */}
          <div className="mb-8">
            <h3 className="font-serif text-xl font-medium text-ink mb-4">名字的故事</h3>
            <div className="prose prose-stone max-w-none">
              {story.split('\n').filter(Boolean).map((paragraph, i) => (
                <p key={i} className="font-sans text-ink-light leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* 适合谁 */}
          {vibe && (
            <div className="mb-8 p-6 bg-paper rounded-2xl">
              <h3 className="font-serif text-xl font-medium text-ink mb-3">适合什么样的人</h3>
              <p className="font-sans text-ink-light leading-relaxed">{vibe}</p>
            </div>
          )}

          {/* 标签 */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-paper-dark border border-paper-dark rounded-full text-ink-light font-sans text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
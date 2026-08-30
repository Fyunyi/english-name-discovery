import { useState } from 'react';
import NameCard from './NameCard';

const PAGE_SIZE = 6;

export default function NameCardList({ results, loading, error, onSelectName }) {
  const [page, setPage] = useState(0);

  // 加载中
  if (loading) {
    return (
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-2 border-paper-dark border-t-accent-gold rounded-full animate-spin mb-6" />
          <p className="font-sans text-ink-lighter">正在翻阅名字的故事...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-paper-dark rounded-torn-sm p-6 animate-pulse">
              <div className="h-8 bg-paper rounded w-1/3 mb-3" />
              <div className="h-4 bg-paper rounded w-1/2 mb-2" />
              <div className="h-4 bg-paper rounded w-3/4 mb-2" />
              <div className="h-4 bg-paper rounded w-2/3" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 错误
  if (error) {
    return (
      <section className="px-4 py-20 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-5 py-3 bg-red-50 border border-red-200 rounded-2xl text-red-700 font-sans text-sm">
          <span>⚠️</span>
          {error}
        </div>
      </section>
    );
  }

  if (!results) return null;

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const currentPage = Math.min(page, totalPages - 1);
  const pageResults = results.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  return (
    <section className="px-4 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <p className="font-sans text-sm text-ink-lighter tracking-widest uppercase mb-3">
          Your Names
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink">
          为你找到的名字
        </h2>
        <p className="font-sans text-ink-lighter mt-3">
          共 {results.length} 个名字 · 点击卡片了解背后的故事
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pageResults.map((nameData) => (
          <NameCard
            key={nameData.name}
            nameData={nameData}
            onClick={onSelectName}
          />
        ))}
      </div>

      {/* 翻页 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="px-4 py-2 bg-white border border-paper-dark rounded-xl font-sans text-sm text-ink-light hover:border-accent-gold disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ← 上一页
          </button>

          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-8 h-8 rounded-lg font-sans text-sm transition-all ${
                  i === currentPage
                    ? 'bg-ink text-paper-light'
                    : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage >= totalPages - 1}
            className="px-4 py-2 bg-white border border-paper-dark rounded-xl font-sans text-sm text-ink-light hover:border-accent-gold disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            下一页 →
          </button>
        </div>
      )}
    </section>
  );
}
import { themes } from '../data/themes';

const colorMap = {
  'accent-sky': 'bg-accent-sky',
  'accent-olive': 'bg-accent-olive',
  'accent-rose': 'bg-accent-rose',
  'accent-gold': 'bg-accent-gold',
};

const borderColorMap = {
  'accent-sky': 'border-accent-sky',
  'accent-olive': 'border-accent-olive',
  'accent-rose': 'border-accent-rose',
  'accent-gold': 'border-accent-gold',
};

export default function ThemeExplore() {
  return (
    <section className="px-4 py-20 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <p className="font-sans text-sm text-ink-lighter tracking-widest uppercase mb-3">
          Explore Themes
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink">
          按主题探索名字
        </h2>
        <p className="font-sans text-ink-lighter mt-3">
          从不同的起点，发现名字的可能性
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className={`card-hover bg-white border ${borderColorMap[theme.color]} border-opacity-20 rounded-torn-sm p-8 cursor-pointer group`}
          >
            {/* 装饰色块 */}
            <div className={`w-12 h-12 ${colorMap[theme.color]} opacity-20 rounded-full mb-5 group-hover:scale-110 transition-transform`} />

            <h3 className="font-serif text-2xl font-medium text-ink mb-1">
              {theme.title}
            </h3>
            <p className="font-sans text-sm text-ink-lighter mb-4">
              {theme.subtitle}
            </p>
            <p className="font-sans text-sm text-ink-light leading-relaxed mb-5">
              {theme.description}
            </p>

            {/* 示例名字 */}
            <div className="flex flex-wrap gap-2">
              {theme.sampleNames.map((n) => (
                <span
                  key={n}
                  className="px-3 py-1 bg-paper text-ink-lighter font-serif text-sm rounded-full"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 敬请期待 */}
      <div className="mt-12 text-center">
        <p className="font-sans text-sm text-ink-lighter/50">
          更多主题即将上线——你可以通过 AI 搜索发现更多名字
        </p>
      </div>
    </section>
  );
}
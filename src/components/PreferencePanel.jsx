import { useState } from 'react';

function toggle(array, item) {
  if (array.includes(item)) return array.filter((i) => i !== item);
  return [...array, item];
}

export default function PreferencePanel({ preferences, onChange }) {
  const [expanded, setExpanded] = useState(false);

  const update = (key, value) => {
    onChange({ ...preferences, [key]: value });
  };

  const styles = ['经典', '文艺', '简约', '自然', '独特', '复古', '现代', '神秘'];
  const connections = ['发音相似', '含义呼应', '首字母相同', '音节数相近'];
  const genders = [
    { value: 'feminine', label: '偏女性化' },
    { value: 'masculine', label: '偏男性化' },
    { value: 'neutral', label: '中性' },
  ];
  const origins = ['拉丁语系', '希腊语', '凯尔特语', '日耳曼语', '希伯来语', '斯拉夫语', '北欧语', '阿拉伯语', '梵语/印度'];
  const lengths = [
    { value: 'short', label: '1-2 音节' },
    { value: 'medium', label: '3 音节' },
    { value: 'long', label: '4+ 音节' },
  ];

  const selectedStyles = preferences.styles || [];
  const selectedConnections = preferences.connections || [];
  const selectedGenders = preferences.genders || [];
  const selectedOrigins = preferences.origins || [];
  const selectedLengths = preferences.lengths || [];
  const firstLetters = preferences.firstLetters || [];

  const hasSelection = firstLetters.length > 0
    || selectedStyles.length > 0
    || selectedConnections.length > 0
    || selectedGenders.length > 0
    || selectedOrigins.length > 0
    || selectedLengths.length > 0;

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* 展开按钮 */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 mx-auto text-ink-lighter hover:text-ink transition-colors text-sm font-sans"
      >
        <span className="inline-block w-5 h-5 rounded-full border border-ink-lighter/30 flex items-center justify-center text-xs">
          {expanded ? '−' : '+'}
        </span>
        {expanded ? '收起偏好' : '个性化偏好（可选）'}
      </button>

      {/* 偏好面板 */}
      {expanded && (
        <div className="mt-4 p-6 bg-paper border border-paper-dark rounded-2xl text-left space-y-6 max-h-[60vh] overflow-y-auto">
          {/* 首字母 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              首字母
            </label>
            <div className="flex flex-wrap gap-1">
              {Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map((letter) => (
                <button
                  key={letter}
                  onClick={() => update('firstLetters', toggle(firstLetters, letter))}
                  className={`w-8 h-8 rounded-lg text-xs font-serif transition-all ${
                    firstLetters.includes(letter)
                      ? 'bg-accent-rose text-white shadow-sm'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* 风格 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              风格气质
            </label>
            <div className="flex flex-wrap gap-2">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => update('styles', toggle(selectedStyles, s))}
                  className={`px-3 py-1.5 rounded-full text-sm font-sans transition-all ${
                    selectedStyles.includes(s)
                      ? 'bg-accent-rose text-white'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 起源地区 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              词源地区
            </label>
            <div className="flex flex-wrap gap-2">
              {origins.map((o) => (
                <button
                  key={o}
                  onClick={() => update('origins', toggle(selectedOrigins, o))}
                  className={`px-3 py-1.5 rounded-full text-sm font-sans transition-all ${
                    selectedOrigins.includes(o)
                      ? 'bg-accent-olive text-white'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* 与中文名的关联 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              与中文名的关联
            </label>
            <div className="flex flex-wrap gap-2">
              {connections.map((c) => (
                <button
                  key={c}
                  onClick={() => update('connections', toggle(selectedConnections, c))}
                  className={`px-3 py-1.5 rounded-full text-sm font-sans transition-all ${
                    selectedConnections.includes(c)
                      ? 'bg-accent-gold text-white'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* 名字长度 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              名字长度
            </label>
            <div className="flex flex-wrap gap-2">
              {lengths.map((l) => (
                <button
                  key={l.value}
                  onClick={() => update('lengths', toggle(selectedLengths, l.value))}
                  className={`px-3 py-1.5 rounded-full text-sm font-sans transition-all ${
                    selectedLengths.includes(l.value)
                      ? 'bg-accent-sky text-white'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* 性别倾向 */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2 font-sans">
              性别倾向
            </label>
            <div className="flex flex-wrap gap-2">
              {genders.map((g) => (
                <button
                  key={g.value}
                  onClick={() => update('genders', toggle(selectedGenders, g.value))}
                  className={`px-3 py-1.5 rounded-full text-sm font-sans transition-all ${
                    selectedGenders.includes(g.value)
                      ? 'bg-accent-sky text-white'
                      : 'bg-white border border-paper-dark text-ink-light hover:border-accent-gold'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* 清除 */}
          {hasSelection && (
            <div className="pt-3 border-t border-paper-dark">
              <button
                onClick={() => onChange({
                  firstLetters: [], styles: [], connections: [], genders: [],
                  origins: [], lengths: [], popularity: [],
                })}
                className="text-xs text-ink-lighter/60 hover:text-accent-rose font-sans transition-colors"
              >
                清除全部偏好
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
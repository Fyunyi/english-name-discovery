import { useState, useRef, useEffect } from 'react';
import { chatWithAI } from '../services/chat';

export default function ChatPanel({ chineseName, currentNames, onNamesUpdate, isOpen, onToggle }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const nameList = currentNames.map((n) => n.name);
      const newNames = await chatWithAI(text, nameList, chineseName);
      const assistantMsg = {
        role: 'assistant',
        content: `已根据你的需求重新生成了 ${newNames.length} 个名字：${newNames.map((n) => n.name).join('、')}`,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      onNamesUpdate(newNames);
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'assistant', content: `抱歉，出了点问题：${e.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    '换一批完全不同风格的名字',
    '太文艺了，来点更硬朗的',
    '推荐一些北欧或凯尔特来源的名字',
    '要更小众冷门的',
    '推荐一些1-2个音节的简短名字',
  ];

  return (
    <>
      {/* 侧边栏切换按钮 */}
      <button
        onClick={onToggle}
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-40 px-3 py-6 bg-ink text-paper-light font-sans text-xs rounded-l-xl shadow-lg transition-all hover:px-4 ${
          isOpen ? 'translate-x-full opacity-0 pointer-events-none' : ''
        }`}
        style={{ writingMode: 'vertical-rl' }}
      >
        AI 助手
      </button>

      {/* 侧边栏 */}
      <div
        className={`fixed right-0 top-0 h-full z-50 w-80 md:w-96 bg-white border-l border-paper-dark shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-paper-dark">
          <div>
            <h3 className="font-serif text-lg text-ink">AI 助手</h3>
            <p className="font-sans text-xs text-ink-lighter">告诉我你想怎么调整名字</p>
          </div>
          <button
            onClick={onToggle}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-paper text-ink-lighter hover:text-ink transition-colors font-sans"
          >
            ×
          </button>
        </div>

        {/* 消息区 */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* 欢迎消息 */}
          {messages.length === 0 && (
            <div className="space-y-3">
              <p className="font-sans text-sm text-ink-lighter">
                对当前结果不满意？告诉我你的想法，我会帮你调整。试试：
              </p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, i) => (
                  <button
                    key={i}
                    onClick={() => { setInput(action); }}
                    className="px-3 py-1.5 bg-paper border border-paper-dark rounded-full text-xs font-sans text-ink-light hover:border-accent-gold transition-colors text-left"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm font-sans ${
                  msg.role === 'user'
                    ? 'bg-ink text-paper-light rounded-br-md'
                    : 'bg-paper text-ink-light rounded-bl-md'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-paper px-4 py-2.5 rounded-2xl rounded-bl-md flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-ink-lighter/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="inline-block w-2 h-2 bg-ink-lighter/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="inline-block w-2 h-2 bg-ink-lighter/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 输入区 */}
        <div className="px-5 py-4 border-t border-paper-dark">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="说点什么..."
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-paper border border-paper-dark rounded-xl text-sm font-sans text-ink placeholder-ink-lighter/50 focus:outline-none focus:border-accent-gold transition-colors disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="px-4 py-2.5 bg-ink text-paper-light font-sans text-sm rounded-xl hover:bg-ink/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              发送
            </button>
          </div>
        </div>
      </div>

      {/* 遮罩 */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/10 md:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
}
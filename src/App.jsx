import { useState, useRef } from 'react';
import Hero from './components/Hero';
import NameCardList from './components/NameCardList';
import NameDetail from './components/NameDetail';
import ChatPanel from './components/ChatPanel';
import ThemeExplore from './components/ThemeExplore';
import Footer from './components/Footer';
import { useNameSearch } from './hooks/useNameSearch';

export default function App() {
  const { results, loading, error, search, setResults } = useNameSearch();
  const [selectedName, setSelectedName] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [lastChineseName, setLastChineseName] = useState('');
  const resultsRef = useRef(null);

  const handleSearch = async (chineseName, preferences) => {
    setLastChineseName(chineseName);
    setChatOpen(false);
    await search(chineseName, preferences);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  const hasResults = results && results.length > 0;

  return (
    <div className="min-h-screen bg-paper-light">
      <Hero onSearch={handleSearch} loading={loading} />

      <div ref={resultsRef}>
        <NameCardList
          results={results}
          loading={loading}
          error={error}
          onSelectName={setSelectedName}
        />
      </div>

      <ThemeExplore />

      <Footer />

      {selectedName && (
        <NameDetail
          nameData={selectedName}
          onClose={() => setSelectedName(null)}
        />
      )}

      {hasResults && (
        <ChatPanel
          chineseName={lastChineseName}
          currentNames={results}
          onNamesUpdate={setResults}
          isOpen={chatOpen}
          onToggle={() => setChatOpen((v) => !v)}
        />
      )}
    </div>
  );
}
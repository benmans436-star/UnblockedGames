import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Gamepad2, 
  X, 
  Maximize2, 
  ChevronLeft, 
  Monitor, 
  Cpu, 
  Hash,
  Trophy,
  Zap,
  LayoutGrid
} from 'lucide-react';
import gamesData from './games.json';

// Design Constants from Recipe 5 (Brutalist style)
const THEME = {
  accent: '#baff00', // Neon Lime
  bg: '#0a0a0a',
  surface: '#141414',
  text: '#ffffff',
  muted: '#888888',
  border: '#2a2a2a'
};

const CATEGORIES = ['All', 'Puzzle', 'Action', 'Arcade', 'Retro', 'Strategy'];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleOpenGame = (game) => {
    setSelectedGame(game);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseGame = () => {
    setSelectedGame(null);
    setIsFullScreen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#baff00] selection:text-black">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 border-b border-[#2a2a2a] bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#baff00] flex items-center justify-center rounded-sm rotate-3">
              <Gamepad2 className="text-black w-6 h-6 -rotate-3" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic font-display">
              Nova<span className="text-[#baff00]">Games</span>
            </h1>
          </div>

          <div className="flex-1 max-w-xl relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
            <input 
              type="text" 
              placeholder="SEARCH THE GRID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-[#2a2a2a] pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[#baff00] transition-colors font-mono uppercase tracking-widest placeholder:text-muted/50"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#baff00] hover:text-black transition-colors border border-transparent hover:border-[#baff00]">
              <Monitor className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-[#baff00] hover:text-black transition-colors border border-transparent hover:border-[#baff00]">
              <Cpu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories bar */}
        <div className="border-t border-[#2a2a2a] bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 overflow-x-auto no-scrollbar py-3">
            <div className="flex items-center gap-2 pr-4 border-r border-[#2a2a2a] text-muted">
              <LayoutGrid className="w-4 h-4" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Filter</span>
            </div>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-4 py-1.5 text-[11px] font-mono uppercase tracking-widest transition-all whitespace-nowrap
                  ${selectedCategory === cat 
                    ? 'bg-[#baff00] text-black font-bold' 
                    : 'text-muted hover:text-white border border-[#2a2a2a] hover:border-white/20'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Featured Section Banner */}
        {!searchQuery && selectedCategory === 'All' && (
          <section className="mb-16 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#2a2a2a] p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#baff00] blur-[120px] opacity-10 pointer-events-none" />
              
              <div className="lg:col-span-7 z-10">
                <div className="flex items-center gap-2 mb-6">
                  <span className="bg-[#baff00] text-black px-2 py-0.5 text-[10px] font-black uppercase tracking-tighter">Featured Alpha</span>
                  <span className="text-muted font-mono text-[10px] tracking-widest">BUILD_v0.2.1</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] mb-8 font-display">
                  Retro<br />Revival
                </h2>
                <p className="text-muted text-lg max-w-lg mb-10 leading-relaxed font-medium">
                  Experience the golden era of browser gaming. Pure performance, zero interruptions, fully unblocked.
                </p>
                <div className="flex gap-4">
                  <button className="bg-[#baff00] text-black px-8 py-4 font-black uppercase italic tracking-tighter hover:bg-white transition-colors">
                    Explore Vault
                  </button>
                  <button className="border border-[#2a2a2a] text-white px-8 py-4 font-black uppercase italic tracking-tighter hover:bg-[#141414] transition-colors">
                    Game Specs
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="aspect-square bg-[#141414] border border-[#2a2a2a] p-6 flex flex-col justify-between group cursor-pointer hover:border-[#baff00] transition-colors">
                  <Trophy className="w-8 h-8 text-[#baff00]" />
                  <div>
                    <h3 className="font-black uppercase tracking-tighter italic">Top Rated</h3>
                    <p className="text-[10px] text-muted font-mono">24H_STATS</p>
                  </div>
                </div>
                <div className="aspect-square bg-[#141414] border border-[#2a2a2a] p-6 flex flex-col justify-between group cursor-pointer hover:border-[#baff00] transition-colors">
                  <Zap className="w-8 h-8 text-[#baff00]" />
                  <div>
                    <h3 className="font-black uppercase tracking-tighter italic">Instant Play</h3>
                    <p className="text-[10px] text-muted font-mono">PLUG_N_PLAY</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Game Grid */}
        <section>
          <div className="flex items-end justify-between mb-8 border-b border-[#2a2a2a] pb-6">
            <div>
              <h2 className="text-4xl font-black tracking-tighter uppercase italic font-display">
                {selectedCategory} <span className="text-muted/30">Archives</span>
              </h2>
              <p className="font-mono text-[10px] text-muted uppercase tracking-widest mt-2">
                FOUND: {filteredGames.length} MODULES_AVAILABLE
              </p>
            </div>
            
            <div className="hidden sm:flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-[#baff00] animate-pulse" />
              <span className="font-mono text-[10px] text-muted uppercase tracking-widest">System_Live</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredGames.length > 0 ? (
              filteredGames.map((game) => (
                <motion.div
                  layout
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer"
                  onClick={() => handleOpenGame(game)}
                >
                  <div className="relative aspect-video bg-[#141414] border border-[#2a2a2a] mb-4 overflow-hidden group-hover:border-[#baff00] transition-colors">
                    <img 
                      src={game.thumbnail} 
                      alt={game.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <div className="absolute top-2 right-2 flex gap-1">
                      <span className="bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 text-[8px] font-mono uppercase tracking-widest border border-white/10">
                        {game.category}
                      </span>
                    </div>
                    
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-[#baff00] text-black p-3 rounded-sm shadow-2xl">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-black uppercase tracking-tighter italic text-lg leading-tight group-hover:text-[#baff00] transition-colors">
                        {game.title}
                      </h3>
                      <p className="text-muted text-xs line-clamp-1 mt-1 font-medium">
                        {game.description}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-muted/30">/0{Math.floor(Math.random() * 9) + 1}</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-32 text-center border border-dashed border-[#2a2a2a]">
                <Hash className="w-12 h-12 text-muted mx-auto mb-4 opacity-20" />
                <p className="font-mono text-muted uppercase tracking-[0.2em]">Zero_Matches_In_Grid</p>
                <button 
                  onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                  className="mt-6 text-[10px] font-mono text-[#baff00] uppercase tracking-widest hover:underline"
                >
                  Reset_Query_Matrix
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#baff00] flex items-center justify-center rounded-sm rotate-3">
                <Gamepad2 className="text-black w-5 h-5 -rotate-3" />
              </div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic">
                Nova<span className="text-[#baff00]">Games</span>
              </h1>
            </div>
            <p className="text-muted max-w-sm mb-8 leading-relaxed">
              Curating the void's most addictive digital assets. Performance optimized for distraction-free exploration.
            </p>
            <div className="flex gap-4">
              {['TW', 'DS', 'GH', 'YT'].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-[#2a2a2a] flex items-center justify-center text-xs font-mono text-muted hover:border-[#baff00] hover:text-[#baff00] transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-mono text-[10px] text-[#baff00] uppercase tracking-[0.3em] mb-6">Nav_Structure</h4>
            <ul className="space-y-3 font-medium">
              <li><a href="#" className="text-muted hover:text-white transition-colors">Home_Base</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">All_Archives</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">Top_Performers</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">System_Updates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] text-[#baff00] uppercase tracking-[0.3em] mb-6">Protocol</h4>
            <ul className="space-y-3 font-medium">
              <li><a href="#" className="text-muted hover:text-white transition-colors">Privacy_Layer</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">Terms_Of_Usage</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">Dev_Portal</a></li>
              <li><a href="#" className="text-muted hover:text-white transition-colors">Report_Bugs</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-muted/50 uppercase tracking-widest">
            © 2026 NOVA_GAMES_CORP. ALL_RIGHTS_RETAINED.
          </p>
          <div className="flex items-center gap-4 text-muted/30 font-mono text-[8px] uppercase tracking-[0.4em]">
            <span>STABLE_RElEASE</span>
            <span>ENCRYPTED_LINK</span>
          </div>
        </div>
      </footer>

      {/* Game Player Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-black"
          >
            {/* Player Toolbar */}
            <header className="h-14 border-b border-[#2a2a2a] bg-[#0a0a0a] flex items-center justify-between px-4">
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleCloseGame}
                  className="flex items-center gap-2 text-muted hover:text-white font-mono text-[10px] uppercase tracking-widest transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back_To_Archives
                </button>
                <div className="w-[1px] h-4 bg-[#2a2a2a]" />
                <h3 className="font-black uppercase tracking-tighter italic text-sm">
                  {selectedGame.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsFullScreen(!isFullScreen)}
                  className={`p-2 transition-colors ${isFullScreen ? 'text-[#baff00]' : 'text-muted hover:text-white'}`}
                  title="Toggle Fullscreen"
                >
                  <Maximize2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleCloseGame}
                  className="p-2 text-muted hover:text-white transition-colors"
                  title="Close Game"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Game Canvas / IFrame */}
            <div className={`flex-1 relative bg-black flex items-center justify-center ${isFullScreen ? 'p-0' : 'p-4 md:p-8'}`}>
              <div className={`
                relative bg-[#141414] border border-[#2a2a2a] shadow-2xl transition-all duration-500
                ${isFullScreen ? 'w-full h-full border-0' : 'w-full max-w-4xl aspect-[4/3]'}
              `}>
                <iframe
                  src={selectedGame.url}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen; pointer-lock"
                  title={selectedGame.title}
                />
                
                {/* Visual Glitch Frame Accents */}
                {!isFullScreen && (
                  <>
                    <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-[#baff00]" />
                    <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-[#baff00]" />
                  </>
                )}
              </div>
            </div>

            {/* Game Footer / Metadata */}
            {!isFullScreen && (
              <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] p-6">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#baff00] text-[10px] font-mono uppercase tracking-widest border border-[#baff00]/20 px-2 py-0.5">
                        {selectedGame.category}
                      </span>
                      <span className="text-muted font-mono text-[10px] uppercase tracking-widest">
                        ID: {selectedGame.id.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-muted text-sm max-w-md font-medium">
                      {selectedGame.description}
                    </p>
                  </div>
                  
                  <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none border border-[#2a2a2a] hover:border-[#baff00] hover:text-[#baff00] text-muted font-mono text-[10px] uppercase tracking-widest px-6 py-3 transition-all">
                      Like_Archive
                    </button>
                    <button className="flex-1 md:flex-none bg-[#baff00] text-black font-black uppercase italic tracking-tighter px-8 py-3 transition-all hover:bg-white">
                      Share_Module
                    </button>
                  </div>
                </div>
              </footer>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

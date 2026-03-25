import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-fuchsia-500/30 overflow-hidden relative flex flex-col">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/20 blur-[120px] pointer-events-none" />
      
      <header className="w-full py-6 px-8 flex justify-center items-center relative z-10">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-cyan-400 animate-gradient-x drop-shadow-[0_0_15px_rgba(217,70,239,0.4)] uppercase">
          Neon Snake & Beats
        </h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
        <SnakeGame />
      </main>

      <footer className="w-full p-6 relative z-10 pb-10">
        <MusicPlayer />
      </footer>
    </div>
  );
}

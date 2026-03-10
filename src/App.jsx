import Marginalia from './components/Marginalia';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import VideoGrid from './components/VideoGrid';
import Footer from './components/Footer';
import { FallingPattern } from './components/ui/falling-pattern';
import './App.css';

function App() {
  return (
    <>
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <FallingPattern
          color="var(--burn-white)"
          backgroundColor="var(--bg-magenta)"
          blurIntensity="0.5em"
          density={1}
          style={{ height: '100vh' }}
        />
      </div>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Marginalia />
        <div className="container">
          <Hero />
          <Ticker />
          <VideoGrid />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;

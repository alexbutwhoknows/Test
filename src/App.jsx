import Marginalia from './components/Marginalia';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import VideoGrid from './components/VideoGrid';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Marginalia />
      <div className="container">
        <Hero />
        <Ticker />
        <VideoGrid />
        <Footer />
      </div>
    </>
  );
}

export default App;

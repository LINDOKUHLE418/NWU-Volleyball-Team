import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import JoinSection from './components/JoinSection';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

export default function App() {
  return (
    <div className="bg-slate-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <JoinSection />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
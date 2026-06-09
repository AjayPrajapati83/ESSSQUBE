import ScrollVideo from '../components/ScrollVideo';
import ScrollFloat from '../components/ScrollFloat';
import GlassPanel from '../components/GlassPanel';
import PillNav from '../components/PillNav';
import PastEvents from '../components/PastEvents';
import Services from '../components/Services';
import Vendors from '../components/Vendors';
import Founders from '../components/Founders';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <ScrollVideo src="https://stream.mux.com/43NlHXsaMrmyzWamMk87m01fNyxSTekAD669BBAPBNm00.m3u8" />
      <PillNav />
      <div style={{ position: 'relative', height: '500vh' }}>
        <ScrollFloat>ESSSQUBE</ScrollFloat>
        <GlassPanel />
      </div>
      
      {/* Content below the hero wrapper */}
      <div className="relative flora-bg z-10 w-full flex flex-col">
        <PastEvents />
        <Services />
        <Vendors />
        <Founders />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

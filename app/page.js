import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DealsOfDay from "@/components/DealsOfDay";
import Categories from "@/components/Categories";
import BestSellers from "@/components/BestSellers";
import WhyBanana from "@/components/WhyBanana";
import PromoBanners from "@/components/PromoBanners";
import NewArrivals from "@/components/NewArrivals";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
<<<<<<< HEAD
import LoginPopup from "@/components/LoginPopup";
import SupportWidget from "@/components/SupportWidget";

// StoreProvider ippo app/layout.js la irukku, inga thevai illa
export default function Home() {
  return (
    <>
=======
import { StoreProvider } from "@/components/Store";

export default function Home() {
  return (
    <StoreProvider>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
      <ScrollProgress />
      <TopBar />
      <Header />
      <main>
        <Hero />
        <DealsOfDay />
        <Categories />
        <BestSellers />
        <WhyBanana />
        <PromoBanners />
        <NewArrivals />
        <Testimonials />
<<<<<<< HEAD
      </main>
      <Footer />

      {/* Guest ku login popup (session ku oru dhadava) */}
      <LoginPopup delayMs={4000} />

      {/* Call / Message / Chatbot */}
      <SupportWidget />
    </>
=======
        <Newsletter />
      </main>
      <Footer />
    </StoreProvider>
>>>>>>> 00f052e0bb8777975238adc26112ba7840b44311
  );
}

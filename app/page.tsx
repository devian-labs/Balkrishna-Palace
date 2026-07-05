import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { About } from "@/components/About";
import { Rooms } from "@/components/Rooms";
import { Amenities } from "@/components/Amenities";
import { ReserveTable } from "@/components/ReserveTable";
import { Gallery } from "@/components/Gallery";
import { Restobar } from "@/components/Restobar";
import { BanquetHall } from "@/components/BanquetHall";
import { Testimonials } from "@/components/Testimonials";
import { BookingPlatforms } from "@/components/BookingPlatforms";
import { LocationContact } from "@/components/LocationContact";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Rooms />
        <Amenities />
        <ReserveTable />
        <Gallery />
        <Restobar />
        <BanquetHall />
        <Testimonials />
        <BookingPlatforms />
        <LocationContact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

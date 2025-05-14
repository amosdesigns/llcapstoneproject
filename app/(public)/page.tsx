import Hero from "@/components/home/Hero";
import Specials from "@/components/home/Specials";
import Testimonials from "@/components/home/Testimonials";
import BookTable from "@/components/home/BookTable";

export default function Home() {
  return (
    <main >
      <Hero />
      <Specials />
      <BookTable/>
      <Testimonials />
    </main>
  );
}

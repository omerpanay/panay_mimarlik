import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectsGrid from "@/components/ProjectsGrid";
import Services from "@/components/Services";
import BizKimiz from "@/components/BizKimiz";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
    return (
        <main>
            <Navbar />
            <Hero />
            <About />
            <ProjectsGrid />
            <Services />
            <BizKimiz />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}

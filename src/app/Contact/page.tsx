import Contact from "@/components/ContactSection/Contact";
import Footer from "@/components/Footer/Footer";
import NavBar from "@/components/Header/Navbar";

export default function page(){
    return(
        <main className="">
            <NavBar />
            <Contact/>
            <Footer/>
        </main>
    )
}
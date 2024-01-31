import AboutText from "@/components/AboutSection/AboutText";
import Footer from "@/components/Footer/Footer";
import NavBar from "@/components/Header/Navbar";

export default function page(){
    return(
        <main className="about">
            <NavBar/>
            <AboutText/>
            <Footer/>
        </main>
    )
}
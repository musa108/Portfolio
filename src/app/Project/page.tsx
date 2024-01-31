import Footer from "@/components/Footer/Footer";
import NavBar from "@/components/Header/Navbar";
import Projects from "@/components/ProjectSection/Projects";

export default function page(){
    return(
        <main className="">
            <NavBar/>
            <Projects/>
            <Footer/>
        </main>
    )
}
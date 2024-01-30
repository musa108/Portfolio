import AboutText from "@/components/AboutSection/AboutText";
import NavBar from "@/components/Header/Navbar";

export default function page(){
    return(
        <main className="about">
            <NavBar/>
            <AboutText/>
        </main>
    )
}
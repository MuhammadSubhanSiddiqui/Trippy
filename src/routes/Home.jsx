import Destination from "../components/Destination";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar"
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Home(){
  return(
    <>
      <Navbar/>
      <Hero
        cName="hero"
        HeroImg="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D"
        title="Your Journey Your Story"
        text= "Choose Your Favourite Destination."
        buttonText="Travel Plan"
        url="/"
        btnClass="Show"
      />
      <Destination/>
      <Trip/>
      <Footer/>
    </>
  )
}

export default Home;
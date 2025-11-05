import Hero from "./Hero/Hero";
import Skills from "./Skills/Skill";
import FeaturedProjects from "./Featured projcects/FeaturedProjects";
import ExperienceEducation from "./Experience/Experince";
function Home (){
    return(
        <section className="home">
<Hero/>
<Skills/>
<FeaturedProjects/>
<ExperienceEducation/>
        </section>
    )
}
export default Home;
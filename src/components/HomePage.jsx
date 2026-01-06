import HomeHero from './HomePageContent/HomeHero.jsx';
import  HomeAbout  from "./HomePageContent/HomeAbout.jsx";
import HomeWhyChoose from "./HomePageContent/HomeWhyChoose.jsx";
import HomeServices from "./HomePageContent/HomeServices.jsx";
import HomeFive from './HomePageContent/Homefive.jsx';
import Homesix from './HomePageContent/Homesix.jsx';

export default function HeroPage () {
    return(
        <div>
            <HomeHero />
            <HomeAbout />
            <HomeWhyChoose />
            <HomeServices />
            <HomeFive />
            <Homesix />
        </div>
    )
}

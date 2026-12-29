import React from "react";
import CountryFinderIcon from "../../../../public/CountryFinderIcon.png";
import CountryFinderScreenshot from "../../../../public/CountryFinderScreenshot.jpeg";
import MotoMeetIcon from "../../../../public/MotoMeetIcon.png";
import MotoMeetScreenshot from "../../../../public/MotoMeetScreenshot.jpeg";
import MyGainplan from "../../../../public/MyGainplanScreenshot.jpeg";
import MyGainplanIcon from "../../../../public/MyGainplanIcon.png";
import MovieNightIcon from "../../../../public/movienight-icon.svg";
import SolarSystemIcon from "../../../../public/SolarSystemIcon.png";
import SolarSystemScreenshot from "../../../../public/SolarSystemScreenshot.jpeg";
import PlaygroundIcon from "../../../../public/PlaygroundIcon.png";
import LoliliIcon from "../../../../public/LoliliIcon.png";
import Project from "@/app/[lang]/sections/Project";
import { Dictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export default function Projects({
  dict,
  lang,
}: {
  dict: Dictionary["projects"];
  lang: Locale;
}) {
  return (
    <section id="projects" className="w-full pb-16 md:pb-24">
      <h2 className="text-3xl mb-2">{dict.whatIHaveWorkedOn}</h2>
      <p>{dict.description}</p>
      <Project
        title={dict.motomeet.title}
        description={dict.motomeet.description}
        link="https://motomeet.app"
        image={MotoMeetIcon}
        hoverImage={MotoMeetScreenshot}
      />
      <Project
        title={dict.countryfinder.title}
        description={dict.countryfinder.description}
        link="https://geo-games.jarne-rolf.de"
        image={CountryFinderIcon}
        hoverImage={CountryFinderScreenshot}
      />
      <Project
        title={dict.lolili.title}
        description={dict.lolili.description}
        link={`/${lang}/lolili`}
        image={LoliliIcon}
      />
      <Project
        title={dict.mygainplan.title}
        description={dict.mygainplan.description}
        link="https://my-gainplan.com"
        image={MyGainplanIcon}
        hoverImage={MyGainplan}
      />
      <Project
        title={dict.moviematch.title}
        description={dict.moviematch.description}
        link="https://movie-match.jarne-rolf.de"
        image={MovieNightIcon}
      />
      <Project
        title={dict.animatedSolarSystem.title}
        description={dict.animatedSolarSystem.description}
        link="https://jaromasterdev.github.io/webgl-solar-system/"
        image={SolarSystemIcon}
        hoverImage={SolarSystemScreenshot}
      />
      <Project
        title={dict.playground.title}
        description={dict.playground.description}
        link="https://playground.jarne-rolf.de"
        image={PlaygroundIcon}
      />
    </section>
  );
}

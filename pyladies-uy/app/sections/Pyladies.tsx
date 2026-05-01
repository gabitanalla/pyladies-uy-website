import React from "react";
import Title from "../components/Title";
import OrganizerCard from "../components/OrganizerCard";

const organizers = [
  {
    name: "Alison Alvez",
    title: "Software Developer",
    url: "/organizer1.jpg",
    linekedinUrl: "https://www.linkedin.com/in/alison-alvez/",
  },
  {
    name: "Gabriela Golmar",
    title: "Fullstack Developer",
    url: "/GabrielaGolmar.png",
    linekedinUrl: "https://www.linkedin.com/in/gabriela-golmar-674a28192/",
  },
];
const Organizers: React.FC = () => {
  return (
    <div className="py-10 align-center flex flex-col items-center gap-8 mt-24">
      <Title title="Conoce a las organizadoras" />
      <div className="flex flex-row gap-4">
        {organizers.map((organizer) => (
          <OrganizerCard
            key={organizer.name}
            name={organizer.name}
            title={organizer.title}
            url={organizer.url}
            linkedinUrl={organizer.linekedinUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default Organizers;

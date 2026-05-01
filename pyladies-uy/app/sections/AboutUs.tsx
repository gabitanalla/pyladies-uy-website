import React from "react";
import Button from "../components/Button";
import useTheme from "../hooks/useTheme";
import Title from "../components/Title";

const buttons = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/pyladies_uy/",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/pyladies-uruguay/",
  },
  {
    label: "Meetup",
    url: "https://www.meetup.com/pyladies-uy/",
  },
];

const AboutUs: React.FC = () => {
  const theme = useTheme();
  return (
    <div
      style={{
        marginTop: "128px",
        width: "25%",
      }}
    >
      <Title title="Sobre nosotras" />
      <p className="text-lg mt-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna ali ullamco laboris nisi ut
        aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit
        in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      </p>
      <div
        className="flex flex-row mt-8 w-full"
        style={{ justifyContent: "space-between" }}
      >
        {buttons.map((button) => (
          <Button key={button.label} label={button.label} url={button.url} />
        ))}
      </div>
    </div>
  );
};

export default AboutUs;

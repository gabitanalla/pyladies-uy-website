import React from "react";
import useTheme from "../hooks/useTheme";

type ButtonProps = {
  label: string;
  url: string;
};

const Button: React.FC<ButtonProps> = ({ label, url }) => {
  const theme = useTheme();
  return (
    <div
      className="py-2 px-4"
      style={{
        borderRadius: "24px",
        backgroundColor: theme.colors.darkPurple,
        color: theme.colors.lightSkyblue,
      }}
    >
      <a href={url} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </div>
  );
};

export default Button;

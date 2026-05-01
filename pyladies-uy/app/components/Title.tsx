import React from "react";
import useTheme from "../hooks/useTheme";

type TitleProps = {
  title: string;
};

const Title: React.FC<TitleProps> = ({ title }) => {
  const theme = useTheme();
  return (
    <h1 className="text-3xl font-bold" style={{ color: theme.colors.skyblue }}>
      {title}
    </h1>
  );
};

export default Title;

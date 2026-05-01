type themeProps = {
  colors: {
    skyblue: string;
    purple: string;
    lightSkyblue: string;
    background: string;
    darkPurple: string;
    darkBlue: string;
  };
};
const useTheme = (): themeProps => {
  return {
    colors: {
      skyblue: "#57C4FF",
      purple: "#5A4397",
      lightSkyblue: "#EEFFFF",
      background: "#FFFEFC",
      darkPurple: "#242249",
      darkBlue: "#161E2D",
    },
  };
};

export default useTheme;

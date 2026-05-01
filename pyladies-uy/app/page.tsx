import Image from "next/image";
import useTheme from "./hooks/useTheme";
import Banner from "./sections/Banner";
import AboutUs from "./sections/AboutUs";
import Organizers from "./sections/Organizers";

export default function Home() {
  const theme = useTheme();
  return (
    <main style={{ backgroundColor: theme.colors.background }}>
      <Banner />
      <div className="flex flex-col px-24">
        <AboutUs />
        <Organizers />
      </div>
    </main>
  );
}

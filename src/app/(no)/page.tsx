import { dictionaries } from "@/data/siteContent";
import { HomePageView } from "@/components/HomePageView";

export default function NorwegianHomePage() {
  return <HomePageView content={dictionaries.no} />;
}

import { dictionaries } from "@/data/siteContent";
import { HomePageView } from "@/components/HomePageView";

export default function EnglishHomePage() {
  return <HomePageView content={dictionaries.en} />;
}

import { SiteDictionary } from "@/data/siteContent";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";

interface HomePageViewProps {
  content: SiteDictionary;
}

export function HomePageView({ content }: HomePageViewProps) {
  return (
    <>
      <SiteHeader locale={content.locale} siteMeta={content.siteMeta} />
      <main>
        <HeroSection
          siteMeta={content.siteMeta}
          services={content.servicesContent.items}
        />
        <AboutSection aboutContent={content.aboutContent} />
        <ServicesSection servicesContent={content.servicesContent} />
        <ClientsSection clientsContent={content.clientsContent} />
        <ContactSection
          contactContent={content.contactContent}
          projectTypes={content.servicesContent.items.map((item) => item.title)}
        />
      </main>
      <SiteFooter
        siteMeta={content.siteMeta}
        footerContent={content.footerContent}
      />
    </>
  );
}

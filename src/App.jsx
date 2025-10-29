import Navigation from "./Navigation.jsx";
import PageContainer from "./PageContainer";
import HeroSection from "./HeroSection";
import CaseStudyTile from "./CaseStudyTile";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop.jsx";
import { Analytics } from '@vercel/analytics/react';


function App() {
  return (
    <PageContainer>
      <ScrollToTop />

      <Navigation />
      <HeroSection />

      <div
        id="work"
        className="px-0 lg:px-site 2xl:px-40 w-full flex flex-col gap-4 pb-20 lg:pb-40"
      >
        <div className="text-base lg:text-lg text-neutral-500 mx-8 lg:mx-6 2xl:mx-12 py-3 lg:py-4 border-b border-neutral-200">Featured work</div>
        <div className="flex flex-col gap-4 pt-0 lg:pt-0 lg:gap-0 lg:flex-row">
          <CaseStudyTile
            imgSrc="/reports-splash.png"
            title="Siemens: Reporting Feature"
            overline="0 to 1 Reporting Feature"
            target="reports-cs"
          />

          <CaseStudyTile
            imgSrc="/cepds-thumb.png"
            title="Siemens: Design System"
            overline="Enterprise Software Design System"
            target="cep-ds-cs"
          
          />


        </div>

        <div className="text-base lg:text-lg text-neutral-500 mx-8 mt-4 lg:mt-8 lg:mx-6 2xl:mx-12 py-3 lg:py-4 border-b border-neutral-200">Other work</div>

        <div className="flex flex-col gap-4 pt-0 lg:pt-0 lg:gap-0 lg:flex-row">
       
        <CaseStudyTile
            imgSrc="/ia-thumb.png"
            title="MileSplit: Information Architecture"
            overline="Information Architecture Redesign"
            target="information-architecture-cs"
          />

<CaseStudyTile
            imgSrc="/ds-thumb.png"
            title="FloSports: Design System"
            overline="Consumer App Design System"
            target="design-system-cs"
          />

          <CaseStudyTile
            imgSrc="/mc-thumb.png"
            title="Milesplit: Onboarding"
            overline="Onboarding Flow"
            target="meet-creation-cs"
          />






          </div>

<div className="flex flex-row">
 

        </div>
      </div>
      <Footer/>
      <Analytics />
    </PageContainer>
    
  );
}

export default App;

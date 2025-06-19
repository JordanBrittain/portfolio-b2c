import CaseHero from "./CaseHero";
import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import CSDetailsSection from "./CSDetailsSection";
import splashImage from "./images/ds-rhythm.png";

function DSCS() {
  return (
    <PageContainer>
      <ScrollToTop />
      <Navigation />
      
      <CaseHero
title={"FloSports: Design System"}
overline={"Design System for Consumer Product"}
subhead={"FloSports is a sports streaming & content company. Their offering is primarily delivered via a multi-platform app (iOS, Web, AppleTV, Android, etc.). In 2023 the company decided to migrate their consumer-facing product from Angular to React. I led the design system aspect of this transition."}
image={splashImage}
/>

<CSDetailsSection
challenge={"There was a lot of room for improvement in our design -> dev handoff. Much of this was due to an old, outdated front-end system that did not match our Figma design system. The company's transition to React afforded us a great opportunity to rebuild our design system."}
goal={"Create a design system both in code and in Figma that would enable us to rebuild our existing product with speed, but was also flexible enough to serve our future needs."}
role={"My involvement began in the planning stages, and as the project progressed, I stepped into a lead role as the only designer on the project."}
/>

      <TextSection
        title="Choosing a Stack"
        copy={[
          "Creating this system from scratch would've been very inefficient. We decided to leverage open-source libraries to expedite the process. After some research, we chose Tailwind for styling and Radix UI for the bones of the basic components. This combination struck a balance between efficiency and flexibility.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ds-tech.png",
          alt: "Logos of the technologies we used: Radix UI & Tailwind CSS",
          caption: false,
        }}
      />

      <TextSection
        title="Figma Architecture"
        copy={[
          "We needed a system that would span all of our platforms (iOS, Android, Web, etc.). So we opted for a multi-file Figma system, starting with a 'Tokens' file for basic elements (colors, typography, icons), followed by a 'Core Components' file for universal components, and finally, platform-specific files.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ds-arch.png",
          alt: "The architecture of the Figma design system.",
          caption: true,
          captionText: "The architecture of the Figma design system.",
        }}
      />

      <TextSection
        title="Building The Tokens"
        copy={[
          "During this phase, I created design tokens (typography, colors, etc.) and collaborated with the engineering team to ensure that the Tailwind config matched.",
        ]}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/ds-colors.png",
          alt: "Our color tokens in Figma.",
          caption: true,
          captionText: "Our color tokens in Figma.",
        }}
        contentTwo={{
          type: "image",
          source: "/ds-tailwind-config.png",
          alt: "The color token equivalent in the Tailwind config file.",
          caption: true,
          captionText:
            "The color token equivalent in the Tailwind config file.",
        }}
      />

      <TextSection
        title="Components & Docs"
        copy={[
          "After establishing the tokens, my focus shifted to designing the global components within the design system. I created documentation to make the system accessible for both devs and designers.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ds-docs.png",
          alt: "The architecture of the Figma design system.",
          caption: true,
          captionText: "Documentation for the Toggle Group Item component.",
        }}
      />

      <TextSection
        title="Aligning Figma Components With React Components"
        copy={[
          "We wanted to achieve a high degree of alignment between the Figma and React components. Not just aesthetically, but also with their properties and values. This makes it much easier for the devs to match the exact configuration of the components that the designers hand-off.",
        ]}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/ds-figma-props.png",
          alt: "Our color tokens in Figma.",
          caption: true,
          captionText:
            "This is what the developer sees when inspecting a component in Figma.",
        }}
        contentTwo={{
          type: "image",
          source: "/ds-react-props.png",
          alt: "The color token equivalent in the Tailwind config file.",
          caption: true,
          captionText:
            "These are the props for the Button component in React. Note the similarities to the Figma component.",
        }}
      />

      <TextSection
        title="Getting In A Rhythm"
        copy={[
          "Things began to take shape as we built more and more components. Eventually, we were able to build a few full pages with the components we'd created.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ds-rhythm.png",
          alt: "The architecture of the Figma design system.",
          caption: false,
        }}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/ds-comps.png",
          alt: "Our color tokens in Figma.",
          caption: false,
        }}
        contentTwo={{
          type: "image",
          source: "/ds-toggle-button.png",
          alt: "The color token equivalent in the Tailwind config file.",
          caption: false,
        }}
      />

      <div className="-mb-14 lg:-mb-20 2xl:-mb-32">
        <TextSection
          title="Put On Hold"
          copy={[
            "A couple months into the project, the business decided to pause the migration to React. This was disappointing, but we still accomplished a lot and had a solid design system on the Figma side of things that we were able to continue using despite the absence of its front-end counterpart. The new Figma design system led to a noticeable uptick in our design team's efficiency.",
          ]}
        />
      </div>

      <TextSection
        title="Continued Learning"
        copy={[
          "I really enjoyed working on this project so I started learning React on my own. Eventually, I was able to build my portfolio (this site) with React and Tailwind. This foundation of knowledge about React & design systems also helped me in future design system projects I worked on, where I was able to build on these skills. Check out my case study about a design system I built at Siemens if you'd like to see a more impressive project.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ds-nav-code.png",
          alt: "The architecture of the Figma design system.",
          caption: true,
          captionText:
            "Some of the code for the navigation component on this portfolio site.",
        }}
      />

      <div className="mb-14 lg:mb-20 2xl:mb-32">
        <TextSection
          title="Final Thoughts"
          copy={[
            "Despite being deprioritized, the project was a success. The system provided some immediate benefits, and we were prepared if the migration were to be reprioritized.",
          ]}
        />
      </div>

      <Footer />
    </PageContainer>
  );
}

export default DSCS;

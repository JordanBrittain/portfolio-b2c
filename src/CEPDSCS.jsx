import CaseHero from "./CaseHero";
import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import CSDetailsSection from "./CSDetailsSection";
import splashImage from './images/docs-splash.png';

function CEPDSCS() {
  return (
    <PageContainer>
      <ScrollToTop />
      <Navigation />
<CaseHero
title={"Siemens: Design System"}
overline={"Enterprise Software Design System"}
subhead={"Creating a design system (both in Figma & code) for a 0-to-1 software product at Siemens."}
image={splashImage}
/>

<CSDetailsSection
challenge={"We needed to build a very complex product very quickly, while maintaining a high standard for the UX and UI of the product."}
goal={"Create a design system that is cheap & fast to build, and easy to use. Make the handoff between the design team and engineering team seamless."}
role={"I was the lead designer on this project. Siemens hired me for this project specifically because of my technical background and experience with design systems."}
/>


      <TextSection
        title="Planning an Architecture"
        copy={[
          "I began by designing the architecture of the system. This wasn’t my first time building a design system, so I already knew I wanted to follow an atomic structure. For the sake of clarity and documentation, I also diagrammed a rough plan to share with the team.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ds-architecture.png",
          alt: "N/A",
        }}
      />

      <TextSection
        title="Tokens"
        copy={[
          'After the architecture was agreed upon, I moved on to establishing tokens: typography, colors, and "dummy data."',
          "Dummy data might seem like an unusual place to start, but because the product was so data-heavy (full of tables and charts), creating realistic mockups was time-consuming. Building a dummy data repository in Figma allowed me to quickly populate components with realistic data as I built them.",
        ]}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/variables-copy.png",
          alt: "N/A",
          caption: true,
          captionText: "An example of some “dummy data” within Figma.",
        }}
        contentTwo={{
          type: "image",
          source: "/variables-colors.png",
          alt: "N/A",
          caption: true,
          captionText: "These are some of the color tokens I created.",
        }}
      />

      <ContentSection
        style="single-square"
        contentOne={{
          type: "image",
          source: "/group-colors-doc-application.png",
          alt: "N/A",
          caption: true,
          captionText:
            "Some documentation about how the color tokens are applied.",
        }}
      />

      <TextSection
        title="Creating a Network"
        copy={[
          "After tokens were in a good place I moved on to creating & documenting small components like buttons, text fields, and subcomponents of the tables. Then eventually moved on to larger components like modals and bar charts. This documentation served both developers and designers.",
          "As the documentation grew, it started to form a network. Documentation linked to other pieces of documentation, and the system evolved into a wiki-like resource. This made it easier for designers and developers to dig as deep as they needed.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/modal-doc.png",
          alt: "N/A",
          caption: true,
          captionText: "Part of the documentation for a modal in the product.",
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/docs-splash.png",
          alt: "N/A",
          caption: true,
          captionText: "Several pages of documentation.",
        }}
      />

      <TextSection
        title="Translating the System into Code"
        copy={[
          "Once the Figma design system was in a good spot, I shifted my attention to the code side.",
          "A large portion of our application was built using MUI, so I began building out MUI’s theme object, which centralizes styling for all components. Just like in Figma, I started with tokens and gradually built up to the styling for components.",
          "I staged the tokens and components in Storybook, which served both as a reference for developers and a guide for designers.",
        ]}
      />

      <ContentSection
        style="single-square"
        contentOne={{
          type: "image",
          source: "/storybook.png",
          alt: "N/A",
          caption: true,
          captionText: "A page from our Storybook implementation.",
        }}
      />

      <TextSection
        title="Continuing to Assist"
        copy={[
          "My workflow became: Build in Figma → Build in MUI → Stage in Storybook.",
          "This made it incredibly easy for developers to match designs. A lot of times, all they had to do was simply pull in the pre-styled components from the system.",
          "While I tried to automate and systematize as much as possible, sometimes the dev team would get stuck. In those cases, I'd spin up my environment, mock it up, and hand off a code snippet to the developers.",
        ]}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/bar-chart.png",
          alt: "N/A",
          caption: true,
          captionText: "The dev team needed some help with truncating the x-axis labels and putting them on an angle.",
        }}
        contentTwo={{
          type: "image",
          source: "/code-snippet.png",
          alt: "N/A",
          caption: true,
          captionText: "This is the solution I came up with and handed off to the dev team.",
        }}
      />

<div className="mb-14 lg:mb-20 2xl:mb-32">
      <TextSection
        title="Results"
        copy={[
          'A design system is never really "done." This whole project unfolded over the course of a year and continues to be improved. I worked on this project while also doing more traditional end-to-end design projects.',
          "On the design side, the team is much more confident using and contributing to the system. This has made us faster, more consistent, and better aligned.",
          "On the engineering side, the first pass at building a feature based on the Figma designs is now much more accurate, which has cut down on back-and-forth and helps us ship significantly faster.",
        ]}
      />
      </div>

      <Footer />
    </PageContainer>
  );
}

export default CEPDSCS;

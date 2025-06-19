import CaseHero from "./CaseHero";
import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import HeaderSection from "./HeaderSection";
import CSDetailsSection from "./CSDetailsSection";
import splashImage from "./images/mc-splash.png";


function MCCS() {
  return (
    <PageContainer>
      <ScrollToTop />
      <Navigation />

      <CaseHero
title={"MileSplit: Onboarding"}
overline={"Onboarding Flow"}
subhead={"Milesplit is a vertical software product for people who host track & field meets. I designed the onboarding flow of the product to be more approachable in order to bring down our customer acquisition cost (CAC) and help us scale."}
image={splashImage}
/>

      <CSDetailsSection
challenge={"Setting up a track & field meet is inherently complex, and our sales team was basically doing this process for our new customers. This was becoming a bottleneck as we tried to grow and acquire new customers."}
goal={"Create a great onboarding experience so that the software is more 'self-serve', lightening the burden on our sales team and enabling us to scale."}
role={"I was the lead and only designer on this project. I worked alongside a project manager, a few engineers, and collaborated with our sales team throughout the process."}
/>



      <TextSection
        title="Understanding the Problem"
        copy={[
          "I kicked off this project by having a few conversations with our sales team to better understand why our customers couldn’t independently set up meets.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/mc-notes.png",
          alt: "N/A",
          caption: true,
          captionText:
            "I captured and organized notes from the conversations in FigJam.",
        }}
      />

      <TextSection
        title="The Main Issue"
        copy={[
          "Customers primarily struggled with creating divisions and events.",
          "Divisions are used to categorize participants by skill (e.g. Varsity, Junior Varsity, Freshman, etc.). Events are competitions like the 100m dash, javelin, 1600m run, etc.",
          "Setting up divisions and events in the software is where most new customers gave up. Which made sense, because we were just throwing them in to the software and hoping they'd figure it out.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-current-xp.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="Getting Buy-in"
        copy={[
          "Everyone on the immediate team was certain that this was a problem we needed to solve, but we didn't quite have buy-in from leadership yet.",
          "The product manager and I put together a quick deck illustrating the problem and highlighting how it affected some key metrics, like CAC.",
          "We took this presentation to some key leaders and pleaded our case. We were successful and got the green light to move forward on the project.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-journey-map.png",
          alt: "N/A",
          caption: true,
          captionText:
            "One of the tools I used to tell the story – a user journey map.",
        }}
      />

      <TextSection
        title="Finding A Solution"
        copy={[
          "I explored solutions and vetted them along the way with the PM and sales team. Eventually, I landed on a direction that felt promising. I created a quick prototype to do some task-based testing with new customers.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/mc-paper-solutions.png",
          alt: "N/A",
          caption: true,
          captionText:
            "I used pencil and paper to rapidly think through solutions.",
        }}
      />

      <HeaderSection title="The Final Designs" />

      <TextSection
        title="Expanding The Onboarding"
        copy={[
          "Our software had a brief onboarding flow before spitting out customers into the full-fledged software. I chose to bring the process of creating divisions and events into that onboarding flow in the form of 5 simple steps.",
        ]}
        chopped={true}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-full-flow.png",
          alt: "N/A",
          caption: true,
          captionText:
            "The five steps for setting up divisions and events that were added to the onboarding flow.",
        }}
      />

      <TextSection
        title="Breaking Things Down"
        copy={[
          "Customers were intimidated by the complexity of the existing product, so I broke the process down into a handful of simple steps.",
          "To keep the experience approachable, non-essential functionality was only disclosed when asked for by the user.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-create-divs.png",
          alt: "N/A",
          caption: true,
          captionText:
            "This is the step in which customers are asked to create the divisions in their meet.",
        }}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/mc-breadcrumb.png",
          alt: "N/A",
          caption: true,
          captionText:
            "This component was used in the header of the flow in order to give customers a sense of where they were in the process.",
        }}
        contentTwo={{
          type: "image",
          source: "/mc-add-div.png",
          alt: "N/A",
          caption: true,
          captionText:
            "UI that was not immediately necessary, such as the UI for adding a division, was only revealed when the customer indicated they needed it. This kept the initial state of the page simple and focused.",
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-create-events.png",
          alt: "N/A",
          caption: true,
          captionText:
            "There is more complexity to events than just choosing which ones you want, but I abstracted that complexity away to unburden customers and keep the cognitive load minimal.",
        }}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/mc-event-copy.png",
          alt: "N/A",
          caption: true,
          captionText:
            "I used the language in the subheadings to reassure customers that there would be more control later.",
        }}
        contentTwo={{
          type: "image",
          source: "/mc-adv-event.png",
          alt: "N/A",
          caption: true,
          captionText:
            "There are customers that want more control. I catered to them while also protecting those who preferred simplicity by providing users the opportunity to opt into the complexity.",
        }}
      />

      <TextSection
        title="Giving Customers Power"
        copy={[
          "In the prior product experience, customers had to switch from page to page in order to edit advanced event settings. The new designs made this process much easier. All of the events and their settings were revealed on a single page, allowing the customer to edit them from a single data table.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-advanced-page.png",
          alt: "N/A",
          caption: true,
          captionText:
            "The advanced event settings page where all of the events and their settings are revealed.",
        }}
      />

      <TextSection
        title="Eliminating Grunt Work"
        copy={[
          "In the existing experience, customers had to do tons of time-consuming creation and editing. To address this, I introduced a step where the customer could choose a template that would pre-populate the divisions and events in their meet, saving them a ton of time.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/mc-templates.png",
          alt: "N/A",
          caption: true,
          captionText: "The step for choosing a template.",
        }}
      />

<div className="mb-14 lg:mb-20 2xl:mb-32">
      <TextSection
        title="The Results"
        copy={[
          "We didn’t have the infrastructure to quantitatively measure the results of the new design, but there was an obvious reduction in the demand on our customer success & sales team, and an increase in the amount of organic onboarding.",
          "It was apparent that this new onboarding design made the experience much more intuitive & approachable. This let us scale without worrying that our onboarding experience was holding us back.",
        ]}
      />
      </div>

      <Footer />
    </PageContainer>
  );
}

export default MCCS;

import CaseHero from "./CaseHero";
import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import HeaderSection from "./HeaderSection";
import CSDetailsSection from "./CSDetailsSection";
import splashImage from "./images/ia-splash.png";


function MCCS() {
  return (
    <PageContainer>
      <ScrollToTop />
      <Navigation />


      <CaseHero
title={"MileSplit: Information Architecture"}
overline={"Information Architecture Redesign"}
subhead={"Milesplit is a vertical software product for people who host track & field meets. I audited and redesigned the information architecture of the product to be more intuitive in order to help retention and feature adoption."}
image={splashImage}
/>

      <CSDetailsSection
challenge={"The information architecture of the product was unintuitive, and interaction patterns were inconsistent across different features. This made it hard for customers to discover and adopt functionality within the product."}
goal={"Make it easier for our customers to fully utilize our platform. Typically, the more features a customer adopts, the more value they get out of the product. This leads to better retention and more money for the business, as some features like payment collection are monetized."}
role={"I was the lead & only designer on this project. I worked alongside a PM and a few engineers throughout the process." }
/>



      <TextSection
        title="Recognizing The Problem"
        copy={[
          "Our existing product was a maze. Despite working on the product for years, I would still occasionally come across pages I'd never seen before. Functionality wasn't where customers expected it to be, and there was nothing to indicate their location within the product. Additionally, the presentation of functionality varied drastically, often without any apparent reason.",
          "This poor user experience had tangible consequences. We would release features our customers had eagerly requested, only to witness extremely slow adoption rates. When we asked customers if they were aware of these features, including those that had been available for years, responses ranged from unawareness to confusion.",
          "It was clear that our customers struggled to find and use the features they needed.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-existing-1.png",
          alt: "N/A",
          caption: true,
          captionText:
            "This is just one of several lengthy pages of endless form fields from the existing product. It’s no wonder why customers were glossing over functionality.",
        }}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-existing-2.png",
          alt: "N/A",
          caption: true,
          captionText:
            "Another page from the existing product. How would a customer know where they were in the architecture? Would they be able to find their way back to this page?",
        }}
      />

      <TextSection
        title="Why The Problem Was Worth Solving"
        copy={[
          "MileSplit's success, similar to other vertical software, lies in providing a comprehensive suite of solutions to the customer. MileSplit's revenue directly correlates with how extensively customers engage with monetized features such as payment collection. We also recognized that the more features a customer utilizes the more likely they are to stick around. So, increasing our customers ability to find and adopt functionality within the product has a direct impact on their life time value.",
          "Additionally, the business was planning on transitioning the product off of its outdated front-end stack and onto React, necessitating that the front-end of the product be rebuilt. This made it an opportune time to make some architectural changes.",
        ]}
      />

      <TextSection
        title="Getting A Lay Of The Land"
        copy={[
          "Even though I had been working on this product for quite some time, there were still areas that were unfamiliar to me, and I didn't have a solid grasp on all the functionality the product offered.",
          "So, to gain a bird's-eye view of the product and everything it offered, I conducted a breakdown of the product's information architecture. It was a lot to take in: a complex, 42-page system that offered tons of information and functionality. However, this exercise provided me and the rest of the team with a better understanding of what we were dealing with and became a valuable asset for us to reference throughout the project.",
        ]}
        chopped={true}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-breakdown.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-close.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="Knowing What To Prioritize"
        copy={[
          "To maintain a manageable project scope, it was essential to identify which features and functionalities were most critical to our customers. Ideally, product metrics would have guided this decision-making process, but such data was not available. So, I leveraged previous research I'd done on our customer base to gain insights into their primary 'jobs to be done' regarding our software and the specific features and functionalities that facilitated these tasks.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-arch.png",
          alt: "N/A",
          caption: true,
          captionText:
            "These are some archetype documents I used to understand which features & functionality I should prioritize; they are an artifact of a previous research project I conducted. ",
        }}
      />

      <TextSection
        title="Where Should Things Go?"
        copy={[
          "This part was a bit trickier. I had a grasp on the existing product, its architecture, and the features/functionality most important to our customers. However, the precise issues with the current architecture remained unclear. How did it deviate from our customers' expectations? What should the ideal architecture look like?",
          "To figure this out, I conducted a card-sorting exercise. I enlisted the help of internal stakeholders for this exercise, aiming to understand their perspective on how they conceptualized the info and functionality of the product.",
        ]}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-card-sort.png",
          alt: "N/A",
          caption: true,
          captionText: "A screenshot from the card sorting exercise.",
        }}
      />

      <TextSection
        title="Bringing Everyone Along For The Ride"
        copy={[
          "Given the project's scope, the number of stakeholders involved, and the significant investment of resources, it was critical to work transparently and collaboratively.",
          "This was achieved through conventional means such as meetings and Slack messages, complemented by a particularly effective method—blog posts. These posts, published on our internal documentation tool, served as comprehensive status updates. The beauty of these posts is that it allowed team members to stay informed at their convenience, and ensured that discussions and decisions were well-documented for future reference.",
        ]}
      />

      <TextSection
        title="Socializing The Process & Roadmap"
        copy={[
          "In addition to the blog posts, I maintained detailed documentation and a roadmap, readily accessible to anyone within the company, which I regularly shared with stakeholders.",
        ]}
        chopped={true}
      />

      <ContentSection
        style="inline"
        contentOne={{
          type: "image",
          source: "/ia-epic.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-timeline.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="A More Intuitive Information Architecture"
        copy={[
          'It was clear from the card sorting exercise that our customers thought of a track meet in terms of "nodes" such as teams, athletes, entries, and events. Since all functionality and tasks are centered around these interconnected nodes, it made sense for the product\'s IA to also be organized around them.',
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-ia.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="Applying Navigation To The Architecture"
        copy={[
          "IA can only be as good as the navigation patterns that it's paired with. I did some competitive research of the navigation patterns of other products that our customers frequently used and appreciated. Eventually, I landed on a direction.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "video",
          source: "/ia-vid-wide.mp4",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-nav-breakdown.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="Painting The Vision"
        copy={[
          "After socializing the new IA and prototype the solution began to feel more tangible to both the team and stakeholders throughout the company. Everyone started to grasp the potential benefits that the new IA might provide to the business.",
          "I capitalized on this momentum by mocking up the product in high-fidelity so that it felt even more real.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-full-light.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="double"
        contentOne={{
          type: "image",
          source: "/ia-nav-closeup.png",
          alt: "N/A",
          caption: false,
        }}
        contentTwo={{
          type: "image",
          source: "/ia-nav-mobile.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-modal.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-headers.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-full-dark.png",
          alt: "N/A",
          caption: false,
        }}
      />

      <TextSection
        title="Increasing Feature Discoverability"
        copy={[
          "One of our big initiatives at the company was to roll out payment collection functionality. This feature lets customers process payments from meet entrants directly through MileSplit. I wanted to show how this new IA & navigation would help us easily integrate and promote new features, like payments",
          "In our old architecture, we would have had to place this new payments feature in a less accessible part of the architecture. But with this new IA, we could position it at the top level.",
        ]}
      />

      <ContentSection
        style="single"
        contentOne={{
          type: "image",
          source: "/ia-payments.png",
          alt: "N/A",
          caption: false,
        }}
      />

<div className="mb-14 lg:mb-20 2xl:mb-32">
      <TextSection
        title="Upward And Onward"
        copy={[
          "This vision of the product captured the attention of stakeholders throughout the organization and sparked discussions that led to the realization of an even bigger opportunity.",
          "Unfortunately, this particular project was put on pause in order to pursue this other opportunity.",
          "It was disappointing to not see these designs come to fruition immediately, but this project laid the groundwork for a project that would bring even more value to the business. Also, I learned a ton about information architecture from this project. I went on to use those learnings in future projects.",
        ]}
      />
      </div>

      <Footer />
    </PageContainer>
  );
}

export default MCCS;

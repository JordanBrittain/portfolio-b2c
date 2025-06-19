import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import CaseHero from "./CaseHero";
import splashImage from "./images/reports-splash.png";
import CSDetailsSection from "./CSDetailsSection";

function ReportsCS() {
    return (

        <PageContainer>
        <ScrollToTop />
        <Navigation />
        <CaseHero
title={"Siemens: Reporting Feature"}
overline={"0 to 1 Reporting Feature"}
subhead={"Siemens hired me to help them go from zero to one on a software product that helps their clients manage & monitor assets. I've intentionally obfuscated several details in this case study for the sake of discretion, but can talk about this project in more detail during an interview."}
image={splashImage}
/>

<CSDetailsSection
challenge={"Siemens’ clients needed visibility into how their assets were being used but the amount of data and variables made this analysis highly complex. They were doing this analysis via spreadsheets, but this was becoming unrealistic as Siemens' business models became more complex."}
goal={"Design an MVP reporting tool that was powerful enough to support meaningful analysis but simple enough to be usable."}
role={"I was brought on for my design system experience, with the goal of improving design/development collaboration. I eventually became the sole senior designer on the project and led end-to-end design of several major features, including the reports feature, which is one of the core features of the product."}
/>




<TextSection
  title="Process & Iterations"
  copy={["I began the project by initiating workshops with the BA team to unpack the \"why\" behind the requirements. We synthesized these learnings into a handful of “scenarios”, which helped the whole team align on the problems we were solving.","Our first iteration took inspiration from analytics tools like Mixpanel. It gave users the ability to slice and dice data across multiple variables. However, stakeholder feedback highlighted that the feature was too complex for their immediate needs. We agreed to reduce the scope of our feature to focus on high-level insights, but also allow users to export raw data for deeper analysis in other tools."]}
/>

<ContentSection
  style="single-square"
  contentOne={{"type":"image","source":"/reports-iteration-1-overview.png","alt":"N/A","caption":true,"captionText":"The first iteration."}}
/>

<TextSection
  title="Final Iteration"
  copy={["I reworked the design to support a \"drill-down\" interaction model which enabled users to start broad and progressively click into more detailed data, rather than requiring them to use dropdowns and filters to get the particular slice of data they’re interested in. This approach made the feature much more intuitive.","The final design received strong stakeholder buy-in. It struck a balance between flexibility and simplicity, and established a modular, reusable system of components and pages that allowed us to easily extend analytics functionality in the future."]}
  
/>

<ContentSection
  style="single-square"
  contentOne={{"type":"image","source":"/reports-iteration-2-overview.png","alt":"N/A","caption":true,"captionText":"The main page in the analytics experience."}}
/>

<ContentSection
  style="single-square"
  contentOne={{"type":"image","source":"/reports-iteration-2-by-group.png","alt":"N/A","caption":true,"captionText":"One of the “child” pages."}}
/>

<ContentSection
  style="single-square"
  contentOne={{"type":"image","source":"/reports-iteration-2-group-a.png","alt":"N/A","caption":true,"captionText":"One of the “grandchild” pages."}}
/>

<div className="mb-14 lg:mb-20 2xl:mb-32">
<TextSection
  title="Results"
  copy={["This was a zero-to-one project, focused on giving users their first real visibility into credit consumption. Prior to this software, clients had to analyze their usage manually via spreadsheets. So the goal was to simply establish a baseline feature for giving user’s some insights, which we accomplished.","Beyond delivering the initial reporting feature, we also established a flexible, modular system for reports, enabling us to quickly iterate and expand the feature's capabilities based on user feedback."]}
  
/>
</div>

<Footer />
    </PageContainer>
  );
}

export default ReportsCS;
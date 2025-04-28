import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import TextSection from "./TextSection";
import ContentSection from "./ContentSection";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

function ReportsCS() {
    return (

        <PageContainer>
        <ScrollToTop />
        <Navigation />

<TextSection
  title="Overview"
  copy={["In 2024, Siemens hired me to help them go from zero to one on a software product that helps their clients manage consumption of Siemens’ EDA products. These products are used to design integrated circuits, and access to them operates on a complex credit system. All of the analysis and accounting of these credits was being done on spreadsheets, but this was becoming unsustainable as Siemens EDA division began to scale."]}
  
/>

<TextSection
  title="My Role"
  copy={["I was brought on for my design system experience, with the goal of improving design/development collaboration. I eventually became the sole senior designer on the project and led end-to-end design of several major features, including the Analytics feature, which is one of the core features of the product."]}
  chopped={true}
/>

<TextSection
  title="The Challenge"
  copy={["Siemens’ clients needed visibility into how their credits were being used — by group, engineer, product, and time — but the amount of data and variables made this analysis highly complex. Our challenge was to design an analytics tool that was powerful enough to support meaningful analysis but simple enough to be usable."]}
  chopped={true}
/>

<TextSection
  title="Constraints"
  copy={["No direct access to end customers. We relied on internal Siemens contacts as proxies.","Limited resources and time. The project operated more like a startup than an enterprise team.","Low design maturity. Many stakeholders were unfamiliar with UX best practices, which impacted how we received and worked with requirements."]}
  chopped={true}
/>

<TextSection
  title="Process & Iterations"
  copy={["We began with a prescriptive requirements document from business analysts, but it lacked clarity on the actual user problems. I initiated workshops with the BA team to unpack the \"why\" behind the requirements. We synthesized these learnings into a handful of “scenarios”, which helped the whole team align on the problems we were solving.","Our first iteration took inspiration from analytics tools like Mixpanel — giving users the ability to slice and dice data across multiple variables. However, stakeholder feedback highlighted that the feature was too complex for their immediate needs. We agreed to reduce the scope of our feature to focus on high-level insights, but also allow users to export raw data for deeper analysis in other tools."]}
  chopped={true}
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

<TextSection
  title="Results"
  copy={["This was a zero-to-one project, focused on giving users their first real visibility into credit consumption. Prior to this software, clients had to analyze their usage manually via spreadsheets. So the goal was to simply establish a baseline feature for giving user’s some insights, which we accomplished.","Beyond delivering the initial analytics feature, we also established a flexible, modular system, enabling the team to quickly iterate and expand analytics capabilities based on user feedback."]}
  
/>

<Footer />
    </PageContainer>
  );
}

export default ReportsCS;
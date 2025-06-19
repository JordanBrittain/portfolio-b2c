import Navigation from "./Navigation";
import PageContainer from "./PageContainer";
import ScrollToTop from "./ScrollToTop";
import Footer from "./Footer";

function About() {
  return (
    
    <PageContainer>
      <ScrollToTop />
      <Navigation />
    <div id="about" className="w-full pt-16 pb-16 lg:pt-38 lg:pb-40 2xl:pb-60 flex flex-col items-center">
       
      <div className="w-cs flex flex-col gap-8 lg:gap-8">
      <img src="/bike-pack.png" className="rounded mb-12"></img>
        <h1 className="font-display text-4xl lg:text-3xl lg:leading-tight font-semibold w-full text-slate-950">
          Hello 👋
        </h1>
        <p className="font-normal text-lg leading-relaxed 2xl:text-xl text-slate-700 lg:leading-relaxed 2xl:leading-relaxed">
          I’m Jordan, a senior product designer. I typically work on B2B products with
          lean teams. I have experience working in startups, agencies, and Fortune 25 companies.
          </p>

          <p className="font-normal text-lg leading-relaxed 2xl:text-xl text-slate-700 lg:leading-relaxed 2xl:leading-relaxed">

          I'm an end-to-end product designer, meaning I do both research & design. I'm also quite technical for a product designer. I know my way around front-end code and can contribute design-related code to projects.
          </p>

          <p className="font-normal text-lg leading-relaxed 2xl:text-xl text-slate-700 lg:leading-relaxed 2xl:leading-relaxed">
          When it comes to process, I like tight feedback loops with both users and internal
          stakeholders. I think that the best products are made by happy teams, so I invest a lot of energy into my relationships with my teammates.
          </p>
          
          <p className="font-normal text-lg leading-relaxed 2xl:text-xl text-slate-700 lg:leading-relaxed 2xl:leading-relaxed">
          When I’m not working, I enjoy spending time outdoors, staying
          active, painting, and hanging out with friends. Some recent adventures of mine include a
          bike-packing trip in Italy and running my first marathon. 🏃
        </p>

        <p className="font-normal text-lg leading-relaxed 2xl:text-xl text-slate-700 lg:leading-relaxed 2xl:leading-relaxed">
          Please don't hesitate to reach out if you'd like to chat or learn more about me!
        </p>
      </div>
    </div>
    <Footer />
    </PageContainer>
  );
}

export default About;

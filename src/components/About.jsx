import React from "react";

const About = () => {
  return (
    <section className="about-sec">
      <div className="containe">
        <div className="first-sec">
          <div className="img-sec">
            <h2>Our Mission</h2>
            <p>
              Impact Tech Solutions is a Professional, Software, Mobile App and
              Web App Development Company that Endeavour on Highly Proficient,
              Intuitive and Cost Effective Software solutions. Since our
              Inception, We have been helping companies across all the
              industries to achieve their Business Goals with Impactful,
              Business-Centric Software Solutions. With our cutting-edge
              technologies, Agile Methodologies and in-depth industry knowledge,
              We support the Digital Transformation of our clients across all
              Business Verticals.
            </p>
          </div>
        </div>

        {/* second and third  */}
        <div className="container">
          <div className="inner-portion-second  about-second-portion">
            <div className="img-sec-left">
              <p>
                Customer <br />
                Engagement Loyalty Program
              </p>
            </div>
            <div className="content-sec-right">
              <p>
                Our tech team is made up of professionals with a lot of passion
                and great skills. At Impact Tech Solutions, we encourage our
                staff members to use their enthusiasm for technology to come up
                with innovative and cost-effective solutions to all of their IT
                problems. Impact Tech Solutions staff individuals have
                undeniably confirmed IT experts, each gaining practical
                experience in a remarkable area of IT skill. Our team is
                committed to providing you and your business with the best IT
                customer service possible. Live support is available 24 hours a
                day, 7 days a week. Quick response to tickets. Exceptional IT
                security to protect your data
              </p>
            </div>
          </div>

          <div className="inner-portion-second inner-portion-third about-sec-third">
            <div className="img-sec-left">
              Benefits With <br />
              ITEconic
            </div>
            <div className="content-sec-right">
              {[
                {
                  heading: "+80%",
                  subheading: "Repeat Sales",
                  className: "common-sec common-sec-1",
                },
                {
                  heading: "2.4X",
                  subheading: "Valuable Clients",
                  className: "common-sec common-sec-2",
                },
                {
                  heading: "+50%",
                  subheading: "Profitability",
                  className: "common-sec common-sec-2",
                },
                {
                  heading: "14X",
                  subheading: "Customer Retention",
                  className: "common-sec common-sec-2",
                },
              ].map((item, index) => (
                <div className={item.className} key={index}>
                  <h2 className="heading">{item.heading}</h2>
                  <p className="subheading">{item.subheading}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

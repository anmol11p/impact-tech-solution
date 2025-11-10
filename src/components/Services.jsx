import React from "react";
import {
  Icon1,
  Icon2,
  Icon3,
  HeadphonesIcon as Icon5,
  ChartIcon as Icon4,
} from "../assets/Icons";

import Servicedata from "../API/Service-item.json";

const IconMap = {
  Icon1: <Icon1 />,
  Icon2: <Icon2 />,
  Icon3: <Icon1 />,
  Icon4: <Icon2 />,
  Icon5: <Icon1 />,
};
const Services = () => {
  return (
    <section className="service-section">
      {/* first-section */}

      <div className="first-section-service">
        <div className="top-banner"></div>
        <div className="container flex">
          <div className="heading">
            Our Solution To Your <br /> Imaginations
          </div>
          <div className="subheading">Our Services</div>

          {/* inner portion  first */}
          <div className="inner-portion-service flex">
            {Servicedata?.map((item, index) => (
              <div className="common-thing" key={index}>
                <div className="left-sec">
                  <div className="icon-sec">
                    <div className="icon-container">
                      {IconMap[item.icon] || <Icon5 />}
                    </div>
                  </div>
                </div>
                <div className="right-sec">
                  <div className="heading">{item.heading}</div>
                  <ul className="list">
                    {item?.list.map((innerItem, index) => (
                      <li key={index}>{innerItem}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          {/* inner portion second */}
          <div className="inner-portion-second">
            <div className="img-sec-left">
              <p>
                Customer <br />
                Engagement Loyalty Program
              </p>
            </div>
            <div className="content-sec-right">
              <ul>
                {[
                  "Easy-to-use promotion hub for creating loyalty marketing campaigns, awarding points, handing out rewards, and initiating personalized communication.",
                  "A member portal and customer loyalty app made specifically for you, or use white-label options.",
                  "Clean dashboards, custom reporting, and insights into member behavior with a 360-degree customer view — all part of AI-powered data analytics.",
                  "Advanced marketing automation system for creating behavior-based campaigns with multiple steps and touchpoints.",
                  "Referral programs, recognition tiers, and progress bars — the most recent developments in loyalty gamification to enhance the customer experience.",
                ].map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          {/* inner portionn third */}
          <div className="inner-portion-second inner-portion-third">
            <div className="img-sec-left"></div>
            <div className="content-sec-right">
              <ul>
                {[
                  "Easy-to-use promotion hub for creating loyalty marketing campaigns, awarding points, handing out rewards, and initiating personalized communication.",
                  "A member portal and customer loyalty app made specifically for you, or use white-label options.",
                  "Clean dashboards, custom reporting, and insights into member behavior with a 360-degree customer view — all part of AI-powered data analytics.",
                  "Advanced marketing automation system for creating behavior-based campaigns with multiple steps and touchpoints.",
                  "Referral programs, recognition tiers, and progress bars — the most recent developments in loyalty gamification to enhance the customer experience.",
                ].map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

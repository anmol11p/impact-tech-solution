import {
  CloudUploadIcon,
  CubeIcon,
  CubeIcon2,
  CubeStackIcon,
  UserNetworkIcon,
} from "../assets/Icons";
import ServiceCard from "./ServiceCard";

const Home = () => {
  return (
    <section className="home-page">
      <div className="image-container">
        <div className="container">
          {/* first-section hommepage */}
          <div className="first-part-homepage">
            <h2 className="heading">
              <span>Loyalty Program</span>
              <span>Development</span>
            </h2>
            <p>
              We have years of experience in designing and <br />
              implementing loyalty programs for businesses <br /> across
              different industries
            </p>
            <div>
              <button className="button-common">Learn More</button>
            </div>
          </div>
        </div>
      </div>
      {/* second section homepage */}
      <div className="second-container container">
        <div className="second-part-homepage ">
          <div className="loyalty-img-sec">
            <div className="wrapper">
              <h2>
                Loyalty Management <br /> Platform
              </h2>
              <ul>
                <li>
                  {" "}
                  Integration with Pos and CRM, as well as in-house and
                  third-party systems, is made simple by robust APIs and batch
                  files
                </li>
                <li>
                  {" "}
                  Worldwide, fulfillment of loyalty rewards from beginning to
                  end is available.
                </li>
                <li>
                  In order to prevent fraud, identify member behavior, and
                  personalize offers, proprietary AI and machine learning are
                  integrated.
                </li>
                <li>
                  {" "}
                  Available in on-premise Enterprise and SaaS Loyalty Cloud
                  models for medium and large businesses.
                </li>
              </ul>
            </div>
          </div>
          <div className="course-home-sec">
            <div className="first-sec-course">
              <ServiceCard
                Icon={CloudUploadIcon}
                title={
                  <>
                    Mobile App <br /> Development
                  </>
                }
                desc="We are aware of the fact that mobile apps are crucial for businesses to reach and engage with their customers."
                color="#ff4d4d"
                width={40}
              />
              <ServiceCard
                Icon={CubeIcon}
                title={<>UI/UX Development</>}
                desc="The importance of providing a seamless user experience that keeps your customers coming back is what a service provider wants."
              />
              <ServiceCard
                Icon={CubeIcon2}
                title={<>Graphic Designing</>}
                desc="A great design can help businesses stand out in a crowded market. We use the latest design trends and tools to create designs that are both visually stunning and highly effective."
                color="#3498db"
              />
            </div>
            <div className="second-sec-course">
              <ServiceCard
                Icon={CubeStackIcon}
                title={<>Web Development</>}
                desc="Your website is the first impression you make on potential customers online. Having a strong online presence is crucial for businesses to succeed."
                color="#ff4d4d"
                width={40}
              />
              <ServiceCard
                Icon={UserNetworkIcon}
                title={<>Digital Marketing</>}
                desc="The importance of digital marketing in today's business landscape is beyond our expectations. "
                color="#ff4d4d"
                width={40}
              />
            </div>
          </div>
        </div>
      </div>
      {/* third section homepage  */}
      <div className="third-container">
        <div className="container">
          <div className="content-third-section-home">
            <div className="image-section">
              <h2>
                Customer Engagement <br />
                Loyalty Program
              </h2>
            </div>
            <div className="content-section">
              <ul>
                <li>
                  Easy-to-use promotion hub for creating loyalty marketing
                  campaigns, awarding points, handing out rewards and initiating
                  personalized communication.
                </li>
                <li>
                  {" "}
                  A member portal and customer loyalty app made specifically for
                  you, or use white-label options.
                </li>
                <li>
                  Clean dashboards, custom reporting, and insights into member
                  behavior with a 360-degree customer view are all part of
                  AI-powered data analytics.
                </li>
                <li>
                  Advanced marketing automation system for creating
                  behavior-based campaigns with multiple steps and touchpoints.
                </li>
                <li>
                  Referral programs, recognition tiers, and progress bars are
                  the most recent developments in loyalty gamification to
                  enhance the customer experience.
                </li>
                <div>
                  <button className="button-common">Learn More</button>
                </div>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* fourth section homepage */}
      <div className="fourth-section-home container">
        <h2>We Take Pride in Our Numbers</h2>
        <div className="achievement-sec">
          <div className="common-thing">
            <span className="heading">8</span>
            <span className="description">Years of Experience</span>
          </div>
          <div className="common-thing">
            <span className="heading">2.4k</span>
            <span className="description">Business Partners</span>
          </div>
          <div className="common-thing">
            <span className="heading">10k</span>
            <span className="description">Solutions Provided</span>
          </div>
          <div className="common-thing">
            <span className="heading">10</span>
            <span className="description">Countries World Wide</span>
          </div>
          <div className="common-thing">
            <span className="heading">3</span>
            <span className="description">Industry Awards</span>
          </div>
        </div>
      </div>

      {/* fifth section homepage */}
      <div className="fifth-section-home"></div>

      {/* sixth section homepage */}
      <div className="six-container container">
        <table className="sixth-section-home ">
          <tbody>
            <tr>
              <td className="common-thing">
                <h2>
                  Our <br />
                  Partners
                </h2>
              </td>
              <td className="common-thing">
                <img
                  src="https://static.wixstatic.com/media/ecf773_92ccbff98efc464fb444c4b9cfd8f987~mv2.png/v1/fill/w_264,h_104,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202023-05-26%20at%201_22_56%20AM.png"
                  alt="Anchor by panasonic"
                  height={50}
                  width={"auto"}
                />
              </td>
              <td className="common-thing">
                <img
                  src="https://static.wixstatic.com/media/ecf773_1e8501c64a2548dd8ffca7704c1783e6~mv2.png/v1/fill/w_202,h_128,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202023-05-26%20at%201_23_49%20AM.png"
                  alt="fit2function"
                  height={50}
                />
              </td>
              <td className="common-thing">
                <img
                  src="https://static.wixstatic.com/media/ecf773_33fb67275fb24165a6954c9ada9e41ea~mv2.png/v1/fill/w_200,h_128,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202023-05-26%20at%201_23_23%20AM.png"
                  height={50}
                  alt="himalaya"
                />
              </td>
              <td className="common-thing">
                <img
                  src="https://static.wixstatic.com/media/ecf773_4de4a76de998461a82f3639362bf1677~mv2.png/v1/fill/w_232,h_128,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot%202023-05-26%20at%201_22_15%20AM.png"
                  height={50}
                  alt="vishal mega mart"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* seventh section homepage */}
      <div className="seventh-container container">
        <div className="seventh-section">
          <div className="first-sec"></div>
          <div className="second-sec">
            <ul>
              <li>HEALTHCARE</li>
              <li>FINANCE</li>
              <li>TECHNOLOGY</li>
              <li>NON PROFIT</li>
              <li>MEDIA & ENTERTAINMENT</li>
              <li>E-COMMERCE</li>
              <li>TELECON</li>
              <li>AUTOMOTIVE</li>
              <li>EDUCATION</li>
              <li>REAL ESTATE</li>
              <li>RETAIL</li>
              <li>HOSPITALITY</li>
              <div>
                <button className="button-common">Get Started</button>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

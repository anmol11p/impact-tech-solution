import React from "react";
import { GlobIcon, LightIcon, SmileIcon, StarIcon } from "../assets/Icons";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa6";

const Solution = () => {
  return (
    <>
      <section className="solution-section container">
        {/* first section */}
        <div className="first-sec-solution">
          <div className="Heading">
            <p>
              Revenue Cycle <br /> Management
            </p>
          </div>
        </div>

        {/* second section */}
        <div className="second-sec-solution">
          <h2 className="heading">Revenue Cycle Management​</h2>
          <p className="para-1">
            At Impact TechSolutions we offer you exceptional Revenue Cycle
            Management services as a leading healthcare service provider in the
            US or India. With Impact TechSolution you can expect to meet all
            your business and clinical requirements like, Administration,
            treatment information, appointment schedules, accounts receivables,
            claims, denial, and reporting management within time and with utmost
            attention and personalization. With our expert Revenue Cycle
            Management and Healthcare Support Services, we help our clients
            devote their attention to their patients while we work
            round-the-clock and offer-
          </p>
          <ul className="list-second-sec">
            <li>
              Punctual end-to-end onboarding and transition for all your RCM
              activities within a time frame.
            </li>
            <li>
              Advanced and detailed data analysis of your past claims, accounts
              receivables, and denial management services.
            </li>
            <li>A unique medical billing process right at your fingertips.</li>
          </ul>
          <p className="para-2">
            nlike most RMS, we provide you solutions that go beyond the
            traditional RCM models and help you. Track and measure your
            performance- by setting benchmarks and assessing the same by
            implementing data analytics- to identify patterns and improve claim
            payouts by 40% Increase revenue- by eradicating leakages and
            maximizing inflows to reduce time in A/R by 30% Improve operations-
            by optimizing efficiency with 100% visibility, working on
            water-tight KPIs and significantly reducing costs Receive custom
            solutions- with the help of personalized medical coding, audits,
            accounts receivable management, and practice advanced analytical
            solutions.
          </p>
        </div>

        {/* third section */}
        <div className="third-sec-solution">
          <div className="heading">
            <h1>Solutions</h1>
          </div>
          <div className="common-part">
            <h1 className="heading-common-part">01</h1>
            <div className="lower-part">
              <h1 className="title">Pre Visit</h1>
              <ul>
                <li>Appointment and Scheduling</li>
                <li>Patient Registration</li>
                <li>Referral Verification</li>
                <li>Eligibility Verification</li>
                <li>Prior Authorization</li>
              </ul>
            </div>
          </div>
          {/* 2 */}
          <div className="common-part common-part-2">
            <h1 className="heading-common-part">02</h1>
            <div className="lower-part">
              <h1 className="title">Post Visit</h1>
              <ul>
                <li>Medical Coding</li>
                <li>Coding Audit</li>
                <li>Charge Entry & Charge Audit</li>
                <li>Payment Posting</li>
                <li>Denial Posting, Management and Follow-ups</li>
                <li>Account Receivables Management</li>
                <li>Claim Dispute Verification</li>
              </ul>
            </div>
          </div>
          {/* 3 */}
          <div className="common-part common-part-3">
            <h1 className="heading-common-part">03</h1>
            <div className="lower-part">
              <h1 className="title">Claims Administration</h1>
              <ul>
                <li>Claims Filing and Conversion</li>
                <li>Denial Posting & Management</li>
                <li>A/R Management</li>
                <li>Claim Dispute Verification</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* fourth section */}
      <div className="fourth-sec-solution">
        <div className="common-thing">
          <div className="icon">
            <SmileIcon />
          </div>
          <div className="desc">
            Customized RCM workflow tools & analytics based dashboard to
            increase efficiency and provide 100% visibility
          </div>
        </div>
        <div className="common-thing">
          <div className="icon">
            <StarIcon />
          </div>
          <div className="desc">
            Smart analytics tools – to identify patterns and improve claim
            payouts by 40%
          </div>
        </div>
        <div className="common-thing">
          <div className="icon">
            <GlobIcon />
          </div>
          <div className="desc">
            Follow-up automation and claim standardization to reduce time in A/R
            by 30%
          </div>
        </div>
        <div className="common-thing">
          <div className="icon">
            <LightIcon />
          </div>
          <div className="desc">
            Zero-surprise operations by maintaining 100% pre-auth for eligible
            claims
          </div>
        </div>
      </div>

      {/* fifth section */}
      <div className="fifth-sec-solution">
        <div className="first-part flex">
          <div className="heading">Let's Work Together</div>
          <div className="subheading">
            Get in touch so we can star working together.
          </div>
          <div className="icon flex">
            <FaLinkedinIn />
            <FaInstagram />
            <FaTwitter />
            <FaFacebook />
          </div>
        </div>
        <div className="second-part">
          <form action="" className="flex">
            <div className="left-part">
              <div className="common-part">
                <label htmlFor="firstname">First Name</label>
                <input type="text" id="firstname" />
              </div>
              <div className="common-part">
                <label htmlFor="lastname">Last Name</label>
                <input type="text" id="lastname" />
              </div>
              <div className="common-part">
                <label htmlFor="email">Email*</label>
                <input type="email" id="email" />
              </div>
            </div>
            <div className="right-part">
              <label htmlFor="message">Message</label>
              <textarea name="message" id="message" rows={10}></textarea>
              <div className="button">
                <button className="button-common">Send</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Solution;

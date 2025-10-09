import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { X, FileText, AlertTriangle, CheckCircle, ExternalLink, Globe, Phone, Mail, User, Building, Clock, Shield } from 'lucide-react';

const Deregistration = () => {
  const { currentLanguage } = useLanguage();

  const content = {
    en: {
      title: "De-Registration",
      subtitle: "Understanding how to deregister from tax obligations and close business accounts",
      sections: [
        {
          title: "What documents are needed for de-registration?",
          content: [
            "In the cases of both de-registration of a specific tax type and full de-registration, RRA may request any documents of proof as necessary. The documents that are required may differ depending upon the nature of the request."
          ]
        },
        {
          title: "When can a taxpayer de-register for a specific tax type?",
          content: [
            "The process to apply for Dormancy of one or more tax types but having other tax account(s) open:",
            "• Go to <a href='https://www.rra.gov.rw' target='_blank' rel='noopener noreferrer' className='external-link'>www.rra.gov.rw</a>",
            "• Click on \"Declare Domestic Taxes here\"",
            "• Fill in your TIN and password and click on sign in if you already have an account in E-Tax",
            "• Once logged in click on \"online requests\"",
            "• Select \"Business closure\" and a page will appear showing either the presence or absence of tax arrears",
            "• On the displayed page, choose \"closure of one tax account\"",
            "• Select your preferred method of receiving the OTP: either via phone or email",
            "• Fill in the OTP and click on verify",
            "• Click the submit button and confirm your request",
            "• Upon successful deactivation, you'll receive a confirmation message",
            "• Click on \"download letter\" to obtain your confirmation letter"
          ],
          importantNote: "There are certain controls in the automation process: When a taxpayer wishes to close only the VAT or Income Tax account under their TIN while keeping other tax accounts active, this action cannot be done online. In such cases, the taxpayer must write a letter to the Assistant Commissioner in charge of the Registration, Filing, Payment, and Monitoring Division, explaining the reason for the request. The letter should be submitted through the e-Correspondence platform. The registration officer will then review and analyse the request."
        },
        {
          title: "When can a taxpayer fully de-register?",
          content: [
            "A taxpayer, or concerned parties, may request for full de-registration if the taxpayer has:",
            "• Permanently ceased all business activities",
            "• Permanently departed Rwanda",
            "• Deceased",
            "It is important to note that tax declarations must continue to be submitted until the taxpayer receives confirmation that the Rwanda Revenue Authority (RRA) has approved the de-registration. Additionally, a taxpayer cannot be de-registered if there are any outstanding tax arrears. However, in the event of a taxpayer's death, RRA may make certain considerations on a case-by-case basis."
          ]
        },
        {
          title: "How can a taxpayer fully de-register?",
          content: [
            "• Go to <a href='https://www.rra.gov.rw' target='_blank' rel='noopener noreferrer' className='external-link'>www.rra.gov.rw</a>",
            "• Click on \"Declare Domestic Taxes here\"",
            "• Fill in your TIN and password and click on sign in if you already have an account in E-Tax (If you don't have an account in E-Tax, click \"sign up.\" Enter your TIN and the telephone number you used for TIN registration. Submit to get your password for system access)",
            "• Once logged in click on \"online requests\"",
            "• Select \"Business closure\" and a page will appear showing either the presence or absence of tax arrears",
            "• On the displayed page, choose \"Business closure\"",
            "• Choose one of the reasons for TIN deactivation. (Note that De-registration reason is only applicable when requested by someone representing a deceased TIN holder or for businesses undergoing liquidation or dissolution)",
            "• Select your preferred method of receiving the OTP: either via phone or email",
            "• Fill in the OTP and click on verify",
            "• Click the submit button and confirm your request",
            "• Upon successful deactivation, you'll receive a confirmation message",
            "• Click on \"download letter\" to obtain your confirmation letter"
          ]
        }
      ]
    }
  };

  const currentContent = content[currentLanguage] || content.en;

  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <X size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">{currentContent.title}</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                {currentContent.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {currentContent.sections.map((section, sectionIndex) => (
          <section key={sectionIndex} className="content-section">
            <h2 className="content-heading">{section.title}</h2>
            <div className="subsection-content">
              {section.content.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="content-paragraph" dangerouslySetInnerHTML={{ __html: paragraph }}>
                </p>
              ))}
              {section.importantNote && (
                <div className="important-note">
                  <div className="note-header">
                    <AlertTriangle size={20} />
                    <h3>Important Note</h3>
                  </div>
                  <p>{section.importantNote}</p>
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="content-section">
          <h2 className="content-heading">Quick Access</h2>
          <div className="digital-services-grid">
            <div className="service-card">
              <h3>E-Tax Portal</h3>
              <p>Access the online deregistration system</p>
              <a href="https://www.rra.gov.rw" target="_blank" rel="noopener noreferrer" className="service-button">
                Go to E-Tax →
              </a>
            </div>
            <div className="service-card">
              <h3>E-Correspondence</h3>
              <p>Submit letters for special cases</p>
              <a href="/communicate-rra" className="service-button">
                Submit Letter →
              </a>
            </div>
            <div className="service-card">
              <h3>RRA Support</h3>
              <p>Get help with deregistration process</p>
              <a href="tel:1415" className="service-button">
                Call 1415 →
              </a>
            </div>
          </div>
        </section>

        <section className="content-section">
          <h2 className="content-heading">Important Considerations</h2>
          <div className="considerations-grid">
            <div className="consideration-card warning">
              <div className="consideration-icon">
                <AlertTriangle size={20} />
              </div>
              <h3>Tax Arrears</h3>
              <p>You cannot be deregistered if there are any outstanding tax arrears. Ensure all taxes are paid before applying.</p>
            </div>
            <div className="consideration-card info">
              <div className="consideration-icon">
                <Clock size={20} />
              </div>
              <h3>Continue Declarations</h3>
              <p>Tax declarations must continue to be submitted until you receive confirmation of deregistration approval.</p>
            </div>
            <div className="consideration-card success">
              <div className="consideration-icon">
                <CheckCircle size={20} />
              </div>
              <h3>Confirmation Letter</h3>
              <p>Always download and keep your confirmation letter as proof of successful deregistration.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Deregistration;

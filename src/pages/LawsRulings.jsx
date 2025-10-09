import { ExternalLink, FileText, Mail, Scale } from 'lucide-react';

const LawsRulings = () => {

  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <Scale size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">Laws, Ministerial Orders and Rulings</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                Understanding the legal framework and how to request official clarifications
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* Where Laws Are Published Section */}
        <section className="content-section">
          <h2>Where are the laws, ministerial orders and rulings governing tax administration published?</h2>
          <div className="info-card">
            <div className="info-icon">
              <FileText size={24} />
            </div>
            <div className="info-content">
              <p>
                All laws, ministerial orders, Commissioner General (CG) rulings, public rulings and ruling cases governing tax administration are available on the RRA website at:
              </p>
              <div className="link-container">
                <a
                  href="https://www.rra.gov.rw/en/laws-policies-and-rulings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-link"
                >
                  <ExternalLink size={16} />
                  https://www.rra.gov.rw/en/laws-policies-and-rulings
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How to Request Rulings Section */}
        <section className="content-section">
          <h2>How can taxpayers ask for rulings if anything is unclear?</h2>
          <div className="info-card">
            <div className="info-icon">
              <Mail size={24} />
            </div>
            <div className="info-content">
              <p>
                If there are any aspects that are unclear, or not covered, by the existing laws, ministerial orders or previous rulings then taxpayers may ask for an official clarification or ruling to be made by RRA.
              </p>
            </div>
          </div>

          <div className="ruling-request-section">
            <div className="section-header">
              <h3>In order to request a ruling, taxpayers must write a letter addressed to the Commissioner General of RRA.</h3>
              <h4>This letter should include the following requirements:</h4>
            </div>

            <div className="requirements-container">
              <div className="requirement-card">
                <div className="card-header">
                  <div className="step-number">1</div>
                  <div className="step-line"></div>
                </div>
                <div className="card-content">
                  <h4>Taxpayer Information</h4>
                  <p>Identify the taxpayer's name and TIN.</p>
                </div>
              </div>

              <div className="requirement-card">
                <div className="card-header">
                  <div className="step-number">2</div>
                  <div className="step-line"></div>
                </div>
                <div className="card-content">
                  <h4>Legal References</h4>
                  <p>Identify the relevant sections of laws, ministerial orders or previous rulings.</p>
                </div>
              </div>

              <div className="requirement-card">
                <div className="card-header">
                  <div className="step-number">3</div>
                </div>
                <div className="card-content">
                  <h4>Justification</h4>
                  <p>State the reason(s) that a ruling is required.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="notice-box">
            <p>
              <strong>Note:</strong> RRA will consider the request and inform the taxpayer of the official ruling directly. In the event that the ruling is considered to be useful to taxpayers more generally, this will also be published as an official ruling on the RRA website on the link above.
            </p>
          </div>
        </section>

        {/* Important Notice Section */}
        <section className="content-section">
          <div className="notice-card info">
            <div className="notice-icon">
              <FileText size={24} />
            </div>
            <div className="notice-content">
              <h3>Stay Updated</h3>
              <p>
                Make sure to regularly check the RRA website for the latest laws, ministerial orders, and rulings to ensure compliance with current tax administration requirements.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LawsRulings;

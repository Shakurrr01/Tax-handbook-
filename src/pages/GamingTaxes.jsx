import React from 'react';
import { Dice6 } from 'lucide-react';

const GamingTaxes = () => {
  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <Dice6 size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">Gaming Taxes</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                Complete guide to gaming taxes and gambling proceeds taxation in Rwanda
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* Explanation Section */}
        <section className="content-section">
          <h2>What are Gaming Taxes?</h2>
          <p>
            Gaming taxes are taxes levied on gambling proceeds and gaming activities.
            These taxes are designed to regulate the gaming industry and generate revenue
            for the government while ensuring responsible gambling practices.
          </p>

          <h3>Tax Rate</h3>
          <p>
            Gaming taxes are charged at a rate of <strong>40%</strong> on gambling proceeds.
          </p>

          <h3>What Constitutes Gambling Proceeds?</h3>
          <ul className="minimal-list">
            <li>Winnings from casino games</li>
            <li>Lottery winnings</li>
            <li>Sports betting proceeds</li>
            <li>Online gambling winnings</li>
            <li>Other gaming activities as defined by law</li>
          </ul>

          <h3>Who is Liable?</h3>
          <p>
            Any individual or entity that receives gambling proceeds is liable to pay
            gaming taxes. This includes both residents and non-residents who engage
            in gambling activities within Rwanda.
          </p>

          <h3>Legal Framework</h3>
          <p>
            Gaming taxes are governed by the relevant provisions in the tax laws
            and regulations of Rwanda. It's important to comply with all legal
            requirements when engaging in gaming activities.
          </p>
        </section>

        {/* Declaration Section */}
        <section className="content-section">
          <h2>How to Declare Gaming Taxes</h2>
          <p>
            Gaming taxes must be declared and paid within the specified timeframe
            after receiving gambling proceeds. Here's how to properly declare your gaming taxes.
          </p>

          <h3>Declaration Requirements</h3>
          <ul className="minimal-list">
            <li>All gambling proceeds must be declared within 30 days of receipt</li>
            <li>Tax rate of 40% applies to all gambling proceeds</li>
            <li>Both residents and non-residents are required to declare</li>
            <li>Supporting documentation may be required</li>
          </ul>

          <h3>Step-by-Step Declaration Process</h3>

          <h4>Step 1: Gather Required Information</h4>
          <ul className="minimal-list">
            <li>Total amount of gambling proceeds received</li>
            <li>Date of receipt of proceeds</li>
            <li>Source of gambling proceeds (casino, lottery, sports betting, etc.)</li>
            <li>Supporting documents (receipts, certificates, etc.)</li>
          </ul>

          <h4>Step 2: Calculate Tax Amount</h4>
          <p>
            Calculate 40% of your total gambling proceeds:
            <br />
            <strong>Tax Amount = Gambling Proceeds × 0.40</strong>
          </p>

          <h4>Step 3: Submit Declaration</h4>
          <p>
            You can submit your gaming tax declaration through:
          </p>
          <ul className="minimal-list">
            <li><strong>E-Tax Portal:</strong> Online declaration through the RRA E-Tax system</li>
            <li><strong>RRA Offices:</strong> Visit any RRA tax center</li>
            <li><strong>Authorized Agents:</strong> Through registered tax agents</li>
          </ul>

          <h4>Step 4: Payment</h4>
          <p>
            Payment can be made through:
          </p>
          <ul className="minimal-list">
            <li>Bank transfers</li>
            <li>Mobile money services</li>
            <li>Cash payments at RRA offices</li>
            <li>Online payment through E-Tax portal</li>
          </ul>

          <h3>Important Deadlines</h3>
          <ul className="minimal-list">
            <li>Declaration must be submitted within 30 days of receiving proceeds</li>
            <li>Payment must be made by the same deadline</li>
            <li>Late declarations may incur penalties and interest</li>
          </ul>

          <h3>Required Documentation</h3>
          <ul className="minimal-list">
            <li>Completed gaming tax declaration form</li>
            <li>Proof of gambling proceeds (receipts, certificates)</li>
            <li>Identification documents</li>
            <li>Any additional supporting documents as required</li>
          </ul>

          <h3>Contact Information</h3>
          <p>
            For assistance with gaming tax declarations, contact RRA:
          </p>
          <ul className="minimal-list">
            <li>Call Center: 3004</li>
            <li>Email: info@rra.gov.rw</li>
            <li>Visit any RRA tax center</li>
          </ul>
        </section>

        {/* Penalties Section */}
        <section className="content-section">
          <h2>Penalties and Fines</h2>
          <p>
            Failure to comply with gaming tax obligations can result in various penalties
            and fines. It's important to understand these consequences to ensure proper compliance.
          </p>

          <h3>Late Declaration Penalties</h3>
          <ul className="minimal-list">
            <li><strong>Late Filing:</strong> 10% penalty on the tax amount for late declaration</li>
            <li><strong>Interest:</strong> 2% per month on unpaid tax amounts</li>
            <li><strong>Additional Penalty:</strong> 50% penalty for declarations filed more than 90 days late</li>
          </ul>

          <h3>Non-Declaration Penalties</h3>
          <ul className="minimal-list">
            <li><strong>Failure to Declare:</strong> 100% penalty on the tax amount</li>
            <li><strong>Interest Charges:</strong> 2% per month from the due date</li>
            <li><strong>Legal Action:</strong> Potential prosecution for tax evasion</li>
          </ul>

          <h3>Under-Declaration Penalties</h3>
          <ul className="minimal-list">
            <li><strong>Under-Declaration:</strong> 50% penalty on the under-declared amount</li>
            <li><strong>Interest:</strong> 2% per month on the under-declared amount</li>
            <li><strong>Additional Fines:</strong> Up to 200% penalty for deliberate under-declaration</li>
          </ul>

          <h3>False Declaration Penalties</h3>
          <ul className="minimal-list">
            <li><strong>False Information:</strong> 100% penalty on the tax amount</li>
            <li><strong>Criminal Charges:</strong> Potential imprisonment for tax fraud</li>
            <li><strong>Additional Fines:</strong> Up to 300% penalty for deliberate fraud</li>
          </ul>

          <h3>Payment Default Penalties</h3>
          <ul className="minimal-list">
            <li><strong>Late Payment:</strong> 10% penalty on unpaid amounts</li>
            <li><strong>Interest:</strong> 2% per month on outstanding balances</li>
            <li><strong>Collection Actions:</strong> Asset seizure and bank account freezing</li>
          </ul>

          <h3>Administrative Penalties</h3>
          <ul className="minimal-list">
            <li><strong>Failure to Keep Records:</strong> Fine of RWF 100,000 to 500,000</li>
            <li><strong>Refusal to Provide Information:</strong> Fine of RWF 200,000 to 1,000,000</li>
            <li><strong>Obstruction of Tax Officers:</strong> Fine of RWF 500,000 to 2,000,000</li>
          </ul>

          <h3>How to Avoid Penalties</h3>
          <ul className="minimal-list">
            <li>Declare gaming taxes within 30 days of receiving proceeds</li>
            <li>Ensure accurate calculation of tax amounts</li>
            <li>Keep proper records and documentation</li>
            <li>Pay taxes by the due date</li>
            <li>Cooperate with RRA officials during audits</li>
            <li>Seek professional advice if unsure about obligations</li>
          </ul>

          <h3>Penalty Relief and Appeals</h3>
          <p>
            In certain circumstances, penalties may be reduced or waived:
          </p>
          <ul className="minimal-list">
            <li><strong>First-Time Offenders:</strong> May qualify for reduced penalties</li>
            <li><strong>Voluntary Disclosure:</strong> Reduced penalties for voluntary correction</li>
            <li><strong>Reasonable Cause:</strong> Penalties may be waived for reasonable cause</li>
            <li><strong>Appeals Process:</strong> Right to appeal penalty assessments</li>
          </ul>

          <h3>Appeals Process</h3>
          <p>
            If you disagree with a penalty assessment:
          </p>
          <ol className="minimal-list">
            <li>Submit a written objection within 30 days</li>
            <li>Provide supporting documentation</li>
            <li>Request a review by RRA management</li>
            <li>If still dissatisfied, appeal to the Tax Appeals Tribunal</li>
            <li>Further appeal to the courts if necessary</li>
          </ol>

          <h3>Penalty Contact Information</h3>
          <p>
            For questions about penalties or to discuss payment arrangements:
          </p>
          <ul className="minimal-list">
            <li>Call Center: 3004</li>
            <li>Email: penalties@rra.gov.rw</li>
            <li>Visit any RRA tax center</li>
            <li>Debt Management Unit: For payment arrangements</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default GamingTaxes;

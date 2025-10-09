import { Monitor, Smartphone, ArrowRight, FileText, CheckCircle, AlertTriangle, ExternalLink, Download, Upload, Search } from 'lucide-react';

const DomesticTaxes = () => {
  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <FileText size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">Domestic Taxes and E-Tax</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                Complete guide to domestic taxes and the E-Tax declaration system
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* What are domestic taxes? */}
        <section className="content-section">
          <h2>What are domestic taxes?</h2>
          <p className="content-paragraph">
            Domestic taxes include the following tax types which can each be declared in a similar manner using E-Tax:
          </p>
          <ul className="minimal-list">
            <li>Income Tax, including:
              <ul className="minimal-list">
                <li>Personal Income Tax (PIT)</li>
                <li>Corporate Income Tax (CIT)</li>
              </ul>
            </li>
            <li>Pay As You Earn (PAYE)</li>
            <li>Value Added Tax (VAT)</li>
            <li>Excise Duty</li>
            <li>Withholding Taxes (WHT)</li>
            <li>Gaming Tax</li>
            <li>Mining Royalty Tax</li>
            <li>Capital Gains Tax</li>
            <li>Road Maintenance Levy</li>
            <li>Tourism Tax</li>
          </ul>
          <p className="content-paragraph">
            Domestic taxes progressively tax income (PIT, CIT, PAYE and Capital Gains Tax), ensure compliance (WHT), efficiently tax consumption (VAT), deter consumption with negative social impacts (Excise Duty and Gaming Tax), and ensure that all Rwandans share the benefit from the country's natural resources (Mining Royalty Tax).
          </p>
          <p className="content-paragraph">
            For more details on the rates and bases of each domestic tax, see their respective chapters in this Tax Handbook.
          </p>
        </section>

        {/* What is E-Tax? */}
        <section className="content-section">
          <h2>What is E-Tax?</h2>
          <p className="content-paragraph">
            E-Tax is a module-based system to manage domestic taxes operations. This includes an online portal through which all domestic tax types can be declared. RRA has developed the E-Tax system to make it easier for taxpayers to declare and pay domestic taxes. This Tax Handbook aims to provide all the information necessary for taxpayers to be able declare online.
          </p>
        </section>

        {/* What is M-Declaration? */}
        <section className="content-section">
          <h2>What is M-Declaration?</h2>
          <p className="content-paragraph">
            In certain cases, Income Tax can also be declared on mobile phones using M-Declaration, see page 128 for more details on declaring Income Tax using M-Declaration.
          </p>
          <p className="content-paragraph">
            However, the majority of domestic taxes can only be declared using E-Tax. Therefore, this chapter focuses on the E-Tax process.
          </p>
        </section>

        {/* Benefits of declaring online */}
        <section className="content-section">
          <h2>What are the benefits of declaring online using E-Tax or on mobile phones using M-Declaration?</h2>
          <p className="content-paragraph">The advantages of declaring online or on mobile phones include being able to:</p>
          <ul className="minimal-list">
            <li>Declare taxes anytime, from anywhere.</li>
            <li>Avoid travel costs of visiting RRA offices.</li>
            <li>Avoid queuing times at RRA offices.</li>
          </ul>
        </section>

        {/* Registration and login */}
        <section className="content-section">
          <h2>How do taxpayers register and login to E-Tax?</h2>
          <p className="content-paragraph">
            Access the E-Tax website at <a href="https://etax.rra.gov.rw" target="_blank" rel="noopener noreferrer" className="external-link">https://etax.rra.gov.rw</a> or through the RRA website <a href="https://www.rra.gov.rw" target="_blank" rel="noopener noreferrer" className="external-link">https://www.rra.gov.rw</a> and click 'Pay Domestic taxes here' on the right of the screen.
          </p>
          <p className="content-paragraph">
            Taxpayers are automatically registered for E-Tax when their business is registered with RDB. To login for the first time, taxpayers login through sign up. The system requires taxpayer to fill in 'TIN' and 'Phone Number' to authenticate the taxpayer who wants to sign up. If the information is the same as the information provided during registration, the system sends the password by SMS and email using the contact details given when register. The taxpayer uses these credentials to 'Sign up'.
          </p>
          <p className="content-paragraph">
            Once logged in, the E-Tax password can be changed by the taxpayer by clicking 'Get Password?' on the left of the E-Tax home screen.
          </p>
        </section>

        {/* TIN lookup */}
        <section className="content-section">
          <h2>What if taxpayers do not know their TIN?</h2>
          <p className="content-paragraph">
            If a taxpayer does not know their TIN, they can visit RRA offices or call the RRA call centre toll-free on 3004.
          </p>
          <p className="content-paragraph">
            In addition, if an individual taxpayer (i.e., not a company) does not know their TIN, they can visit the RRA website or use below link: <a href="https://etax.rra.gov.rw/nidAssignedTIN/" target="_blank" rel="noopener noreferrer" className="external-link">https://etax.rra.gov.rw/nidAssignedTIN/</a> and click 'Search for TIN using National ID' as per the following screen:
          </p>
          <p className="content-paragraph">
            This leads to the following screen asking whether the taxpayer registered their TIN using a Rwandan National ID or a Passport. After clicking on the relevant choice, the National ID or Passport Number can be entered, and the associated TIN is displayed by clicking 'Show TIN'.
          </p>
        </section>

        {/* Common problems */}
        <section className="content-section">
          <h2>What are the common problems when using E-Tax?</h2>
          <p className="content-paragraph">
            There are three main types of problems faced by taxpayers when using E-Tax, this concern: annexures not validating, particular tax types or tax periods not being available on the 'Document Details' screen or declarations not submitting. Potential solutions to these problems are discussed in turn below.
          </p>
        </section>

        {/* Annexure validation problems */}
        <section className="content-section">
          <h2>What are the causes of an annexure not validating?</h2>
          <p className="content-paragraph">When completing annexures, ensure to:</p>
          <ul className="minimal-list">
            <li>'enable content' after opening the spreadsheet.</li>
            <li>use the required date format (dd/mm/yyyy) for the dates entered and the computer's settings.</li>
            <li>avoid blank cells for rows that have been started</li>
            <li>try using a Windows computer instead of a Mac.</li>
            <li>click to 'Validate' and save the annexure.</li>
          </ul>
          <p className="content-paragraph">See page 97 for more details on solving these problems.</p>
        </section>

        {/* Tax type not available */}
        <section className="content-section">
          <h2>What if the particular tax type or tax period is not available for declaration?</h2>
          <p className="content-paragraph">
            If the tax type and tax period for the relevant declaration is not available on the 'Document Details' screen, the taxpayer can request for it by calling the RRA call centre toll-free or visiting RRA offices.
          </p>
        </section>

        {/* Declaration not submitting */}
        <section className="content-section">
          <h2>What are the causes of a declaration not submitting?</h2>
          <p className="content-paragraph">
            When submitting declarations: the annexures must be uploaded, its information equals to the declaration form information, and all certified by clicking in certifying box.
          </p>
          <p className="content-paragraph">
            If the declaration and annexures information are not equal, either the declaration or the annexures must then be changed until they are equal and accurate, see page 107 for details.
          </p>
        </section>

        {/* Step-by-step guide */}
        <section className="content-section">
          <h2>Step-by-Step guide to declaring domestic taxes</h2>

          <div className="step-guide">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Log-in to E-Tax</h3>
                <p>
                  Access the E-Tax website at <a href="https://etax.rra.gov.rw" target="_blank" rel="noopener noreferrer" className="external-link">https://etax.rra.gov.rw</a> or through the RRA website <a href="https://www.rra.gov.rw" target="_blank" rel="noopener noreferrer" className="external-link">https://www.rra.gov.rw</a> and clicking on 'Pay Domestic taxes here' on the right of the screen. This loads the following login screen:
                </p>
                <p>Login using the TIN and E-Tax password.</p>
                <p>See page 94 if the TIN is not known. If a taxpayer does not know their password, it can be reset by clicking 'Get Password?' on the E-Tax system login and receiving a new password by SMS and email to the address used when registering.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Download, complete, validate and save annexures</h3>
                <p>After logging in, the E-Tax home page is loaded as shown below.</p>
                <p>The first step of declaring domestic taxes is to download, complete and save the annexures of that tax type.</p>
                <p>To download annexures, hover the mouse over 'Annexure Downloads' on the top-right hand side of the E-Tax homepage, and click on the applicable tax type to download the annexures.</p>
                <p>This will start a download of a spreadsheet file which can be opened in Microsoft Excel or other spreadsheet software.</p>
                <p>The annexures differ depending upon the tax type. For details on a specific tax type, view the relevant chapter of this Tax Handbook.</p>
                <p>Annexures have an 'Instructions' tab and at least one other tab to be completed. Only the tabs that are relevant to the taxpayer in that tax period need to be completed. Each relevant tab must be completed, validated and saved separately.</p>

                <div className="example-box">
                  <h4>Example 3</h4>
                  <p>For VAT, the annexure is titled 'VatAnnexure_1.1.xlsm'. The VAT annexure has six tabs: Instructions, Sales, Purchases, VAT Importation, Deductible VAT Reverse and VAT Retained.</p>
                </div>

                <p>There are five important things to note when completing the annexures of all domestic taxes. This concern:</p>
                <ul className="minimal-list">
                  <li>Enabling Content</li>
                  <li>Date Format</li>
                  <li>Blank Cells</li>
                  <li>Mac computers</li>
                  <li>Validating and Saving</li>
                </ul>

                <h4>Enabling Content</h4>
                <p>The first thing that must always be done after opening the spreadsheet is to enable the active content. Without enabling content, it is not possible to validate or save the annexures. The process of enabling content varies depending upon the spreadsheet software.</p>

                <div className="example-box">
                  <h4>Example 4</h4>
                  <p>To enable content using Microsoft Excel 2007, when the document opens click 'Options' on the 'Security Warning' at the top of the screen.</p>
                  <p>In the resulting 'Security Alert – Macros & ActiveX' box that opens, click to 'Enable this content' then 'OK'. These steps are shown below.</p>
                </div>

                <h4>Date Format</h4>
                <p>In order to validate the annexure, all dates must be entered in the required format of dd/mm/yyyy. However, it is also important to note that the annexures will not validate if the date settings of the computer are also not in the format of dd/mm/yyyy. This may show the following error message, even if the dates entered in the cells are in the correct format.</p>
                <p>The process of changing the date format of the computer varies depending on the computer operating system. Date formats are often linked to the language settings of the operating system; E-Tax is set to English (UK).</p>

                <div className="example-box">
                  <h4>Example 5</h4>
                  <p>To change the date settings on Windows 7, click:</p>
                  <p>Control Panel → Clock, Language and Region → Region and Language → Change the date, time or number format → Format: English (United Kingdom) → Short Date: dd/MM/yyyy.</p>
                </div>

                <h4>Blank Cells</h4>
                <p>If any data is entered in a row, then that row must be completed before validating. In addition, the majority of columns cannot be left empty. This may show the following error message.</p>

                <div className="example-box">
                  <h4>Example 6</h4>
                  <p>Rukundo is completing the Sales tab of the VAT Annexure. In one particular transaction, there are no Exempt Sales. In order to validate and save correctly, Rukundo must enter '0' in the 'Exempted Sales Amount' column instead of leaving it empty.</p>
                </div>

                <h4>Mac computers</h4>
                <p>The E-Tax system is not yet fully compatible with Apple Mac computers. If the taxpayer is using a Mac computer and the annexure is failing to validate and save, despite enabling the content, using the correct date format and avoiding blank cells, there may be an issue with compatibility. Try again using a Windows computer.</p>

                <h4>Validating and Saving</h4>
                <p>Annexures are saved in a different way to other spreadsheets. For each tab, once all data is entered for the tax period, click the validate button within the excel spreadsheet.</p>
                <p>This will check that all data is entered in the required formats. If this is the case, it will automatically save a text file under the folder C:/RRA in the user's local machine.</p>
                <p>If any of the format rules are violated, it will alert an error message and the file will not be created. The error message explains what needs to be corrected.</p>
                <p>Even after the file is created, any changes can still be made. Clicking validate, this will save over and replace the previous file.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Select and complete the declaration form</h3>
                <p>After all the relevant annexures have been downloaded, completed, validated and saved, the declaration form can be completed. This requires logging back into E-Tax and accessing the homepage.</p>
                <p>Hover the mouse over 'Tax Declaration' in the left side of the E-Tax homepage, and then click on 'New Declaration' from the list that appears. To revise previously submitted declarations, click on 'Submitted Declarations'. Clicking 'New Declaration' leads to the following screen.</p>
                <p>Without changing the type, year or tax type, click 'Submit' to continue to the 'Document Details' page.</p>
                <p>The 'Document Details' page lists all un-submitted tax declarations. The status column is set to 'In progress' if any declaration details have been entered, or 'pending' if no details have yet been entered. Once a declaration has been submitted, it is no longer accessible on this screen.</p>
                <p>To enter a tax declaration, click on the document number of the relevant tax type and tax period. Ensure the correct tax type and tax period is chosen.</p>
                <p>If a taxpayer wishes to declare for a particular tax type, or tax period, and this is not available on the 'Document Details' screen, the taxpayer can request for it to be added by visiting RRA offices or calling the RRA Call Centre toll-free on 3004.</p>
                <p>Having clicked on the document number of the relevant tax type and tax period, the screen now focuses on that particular declaration, as seen below. The first step is to click on 'Enter Declaration'.</p>
                <p>This opens the declaration form. The white boxes are entry fields where numbers must be entered (or left as zero). After all the necessary fields are entered, click to 'save' and automatically calculate the grey calculation boxes, including the tax due.</p>
                <p>Many of the rows in the declaration form are similar to the columns of the annexures that have previously been completed. The important distinction is that in the declaration form, the total combined values for all rows during that tax period must be entered.</p>

                <div className="example-box">
                  <h4>Example 7</h4>
                  <p>Amahoro enters the details of her monthly VAT declaration, shown below. After entering the details in the white boxes, she clicks 'save' and the VAT due for Amahoro this tax period is calculated automatically.</p>
                </div>

                <p>After saving the declaration form and checking that the fields entered were correct, click 'Continue with Upload Annexures'.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Upload annexures, compare with the declaration form and submit the declaration</h3>
                <p>To support the declaration form, the previously validated and saved annexures must also be uploaded as evidence. The annexures that can be uploaded depend upon the tax type that is being declared. Each annexures tab is uploaded separately.</p>

                <div className="example-box">
                  <h4>Example 8</h4>
                  <p>Amahoro continues her VAT declaration as saved above. She uploads 'Sales', 'Local Purchase', 'VAT Importation' and 'VAT Retained' annexures as required. She has no 'Deductible VAT Reverse' to declare in this tax period, so this annexure is not uploaded.</p>
                  <p>For each of the applicable annexures, she clicks 'Upload', then 'Choose File'. All annexures are automatically saved in the C: drive, in the 'RRA' folder. Once selected, she clicks submit, and repeats for all relevant annexures.</p>
                </div>

                <p>After annexures have been uploaded, they can be checked by clicking on 'view', and changed by clicking on 'delete' and then re-uploading. Once all relevant annexures are uploaded and correct, click on 'Compare with Declaration'.</p>
                <p>This allows comparison of information between the declaration and the annexures. If these are equal, then certify that the entries on this declaration are true and correct and confirm understanding that a false declaration may result in prosecution by clicking on 'I accept'. Then submit the declaration by clicking 'Submit'.</p>
                <p>If the declaration and annexures are not equal, it is not possible to submit the declaration. Either the declaration or the annexures must then be changed until they are equal and accurate. To change the declaration form, click 'Modify Declaration'. To change the annexures, click 'Delete' on the relevant annexure, make necessary changes in the annexure's spreadsheet, validate and save as before, and then re-upload the revised annexures. Then follow the same steps as before to certify and submit the declaration.</p>

                <div className="example-box">
                  <h4>Example 9</h4>
                  <p>Amahoro checks that the values of the declaration form and annexures are equal, certifies that the values are true and correct, then submits the VAT declaration.</p>
                </div>

                <p>There may be a slight delay as the declaration is submitted. If the declaration is submitted successfully, the following screen is loaded.</p>
                <p>For more details on acknowledgement receipts and paying taxes due, see page 436.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Penalties Section */}
        <section className="content-section">
          <h2>Penalties and Fines</h2>
          <p>
            There are penalties and fines for certain offences that are similar for the majority of domestic taxes. The penalties and fines for these offenses are explained in turn below.
            For penalties and fines that are relevant to specific tax types, see their respective chapters in this Tax Handbook.
          </p>
          <p>If a taxpayer makes a voluntary self, the penalties and interest described in this section are waived.</p>
        </section>

        <section className="content-section">
          <h2>What are the penalties for late declaration and late payment?</h2>
          <p>A taxpayer who has failed to submit a tax declaration and payment within the required deadline must still declare and pay, and is subject to:</p>
          <ul className="minimal-list">
            <li>Fine for late payment, depending on the period:
              <ul className="minimal-list">
                <li>20% of the tax due if the time limit has not been exceeded by 30 days</li>
                <li>40% of the tax due if the time limit has been exceeded by 30 days but not by 60 days</li>
                <li>60% of the tax due if the time limit has been exceeded by 60 days</li>
              </ul>
            </li>
            <li>Interest for late payment:
              <ul className="minimal-list">
                <li>0.5% if delay does not exceed 6 months</li>
                <li>1% if delay exceeds 6 months but not more than 12 months</li>
                <li>1.5% if delay exceeds 12 months</li>
              </ul>
            </li>
            <li>Fixed administrative fine:
              <ul className="minimal-list">
                <li>FRW 50,000 for annual turnover below FRW 20,000,000</li>
                <li>FRW 300,000 for annual turnover above FRW 20,000,000, a public institution or a non-profit making organization</li>
                <li>FRW 500,000 for 'large' taxpayers</li>
              </ul>
            </li>
          </ul>

          <div className="example-card">
            <h3>Example 10</h3>
            <p>
              Ubumwe declared monthly VAT for January 2024 late (declared 25th Feb 2024 instead of by 15th Feb). VAT Due: FRW 80,000; small taxpayer; first late filing.
              Penalties: 20% of FRW 80,000 = FRW 16,000; interest 0.5% × 1 month = FRW 400; administrative fine = FRW 50,000. Total in addition to tax due: FRW 66,400.
            </p>
          </div>
        </section>

        <section className="content-section">
          <h2>What are the penalties if tax due is declared on time but paid late?</h2>
          <ul className="minimal-list">
            <li>Fine for late payment: 5% (≤30 days), 10% (≤60 days), 30% (&gt;60 days)</li>
            <li>Interest for late payment: 0.5%, 1%, or 1.5% per bands above</li>
            <li>Fixed administrative fine for late filing: FRW 50,000 / 300,000 / 500,000 by category</li>
          </ul>
          <p>Administrative fines double for a second late filing and triple for the third and subsequent offenses of the same tax type if repeated within five years.</p>
        </section>

        <section className="content-section">
          <h2>What are the penalties for a taxpayer who declares less than the correct tax due?</h2>
          <p>The penalties for under-declaration depend on whether the taxpayer rectifies their own tax declaration or whether RRA finds the understatement.</p>
          <ul className="minimal-list">
            <li>RRA finds understatement ≥10% and ≤20% of correct amount → 10% fine + late payment interest</li>
            <li>RRA finds understatement &gt;20% of correct amount → 20% fine + 1.5% monthly interest (late payment interest rules apply)</li>
            <li>Self-reassessment after deadline but before audit notification → 5%, 10%, or 30% fine per lateness bands above</li>
          </ul>
          <div className="example-card">
            <h3>Example 11</h3>
            <p>
              Immaculée declared PAYE of FRW 125,000 but correct amount was FRW 165,000. Understatement = 24.2%.
              She pays the FRW 40,000 difference + 1.5% monthly interest for 4 months (FRW 2,400) + 20% fine (FRW 8,000) = FRW 10,400 in penalties and interest.
            </p>
          </div>
        </section>

        <section className="content-section">
          <h2>Rules concerning interest, fixed administrative fines and repeat offenders</h2>
          <p>
            Interest is non-compounding (charged only on principal tax due). Interest is charged from the first day after the tax should have been paid until the day of payment (inclusive).
            Every started month counts as a full month. Interest cannot exceed 100% of the original tax due.
          </p>
          <p>
            If an offence is repeated on another occasion within two years, the fixed administrative fine is doubled. If repeated on any other occasions within two years, the fixed administrative fine is quadrupled.
            Taxpayers are informed by RRA whether they are categorised as small, medium or large taxpayers.
          </p>
        </section>

        <section className="content-section">
          <h2>Payment allocation order</h2>
          <p>When a taxpayer makes a payment after penalties and interest are due, the allocation order is:</p>
          <ol className="minimal-list">
            <li>Principal tax</li>
            <li>Penalties</li>
            <li>Interests</li>
          </ol>
        </section>
      </div>
    </div>
  );
};

export default DomesticTaxes;

import React from 'react';
import {
    FileText,
    Smartphone,
    Monitor,
    Globe,
    Settings,
    Cloud,
    CheckCircle,
    BookOpen,
    Calculator,
    TrendingUp,
    Shield,
    Users,
    Wifi,
    Download,
    AlertTriangle,
    XCircle,
    Ban,
    Newspaper,
    Clock,
    DollarSign
} from 'lucide-react';
import '../styles/Pages.css';
import '../styles/EisEbms.css';

const EisEbms = () => {

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <FileText size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">Electronic Invoicing System (EIS)</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Comprehensive Guide to EBM and Electronic Invoicing
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                {/* Explanation Section */}
                <section className="content-section">
                    <h2>Explanation of Electronic Invoicing System</h2>

                    <div className="info-box">
                        <h3>What is the Electronic Invoicing System?</h3>
                        <p className="content-paragraph">
                            The Electronic Invoicing System (EIS) formerly known as EBM (Electronic Billing Machine) refers to various methods of printing RRA certified invoices and sending sales data to RRA in real-time. EIS is not a type of tax, but helps to improve bookkeeping and Value Added Tax (VAT) collection. EIS invoices are required to be provided to buyers for every sales transaction by every registered taxpayer (EBM for all).
                        </p>

                        <p className="content-paragraph">
                            EIS will be used to refer to electronic billing machines (EBMs) as well as software used to print RRA certified invoices (such as VSDC). There are two versions of EBMs. The new EBM version 2.1 (EBM 2.1) and EBM 2.0, both in a form of software now available for taxpayers to install onto desktop or laptop computers, see page 237 for more details. VSDC can be incorporated with privately provided billing systems.
                        </p>

                        <p className="content-paragraph">
                            EISs have proven benefits to tax administration and RRA is committed to increasing and enforcing the uptake and use of EISs. EISs have also been introduced in many other countries around the world and are a key priority in RRA's vision of becoming "a model revenue administration optimally financing national needs".
                        </p>

                        <p className="content-paragraph">
                            Taxpayers are encouraged to take advantage of the functionality provided in EBM 2.1. The advantages of EBM 2.1 are outlined later in this section.
                        </p>

                        <p className="content-paragraph">
                            This Tax Handbook will focus on EBM 2.1 which is the latest version.
                        </p>

                        <div className="contact-info">
                            <p className="content-paragraph"><strong>For any questions regarding EIS/EBMs, contact the Tax Control and Operational Support Division within RRA directly by calling 078818 5702.</strong></p>
                        </div>
                    </div>

                    <h3>What are the benefits of EIS/EBMs?</h3>
                    <p className="content-paragraph">
                        There are numerous benefits of EIS/EBMs, both to compliant taxpayers and to the tax administration. These benefits to the taxpayer, to RRA and to Rwanda include:
                    </p>
                    <div className="benefits-grid">
                        <div className="benefit-item">
                            <h4><Calculator size={20} /> VAT Declaration</h4>
                            <p>EIS/EBM sales data can be copied and pasted into the 'Sales' tab when completing the VAT annexures, making it quicker and easier for taxpayers to declare and pay VAT, see page 245 for more details on this process.</p>
                        </div>
                        <div className="benefit-item">
                            <h4><BookOpen size={20} /> Bookkeeping</h4>
                            <p>Improving bookkeeping and stocktaking for taxpayers through using EIS/EBMs to record the exact items and prices being sold.</p>
                        </div>
                        <div className="benefit-item">
                            <h4><Shield size={20} /> Audit Process</h4>
                            <p>Simplifying the audit process, reducing the time and interruption of taxpayer's daily operations</p>
                        </div>
                        <div className="benefit-item">
                            <h4><TrendingUp size={20} /> Tax Revenue</h4>
                            <p>Reducing the potential for tax evasion, ensuring that taxpayers can compete fairly, and increasing the tax revenues for public spending.</p>
                        </div>
                    </div>

                    <div className="highlight-box">
                        <h3>Which taxpayers must have EIS/EBMs?</h3>
                        <p className="content-paragraph"><strong>All registered taxpayers are required to have and use EIS/EBM at each of their sales locations.</strong></p>
                    </div>

                    <h3>What are various types of EBM2.1 Solutions?</h3>
                    <p className="content-paragraph">
                        EBM 2.1 as an upgraded EIS version is available with various solutions where taxpayers may choose the solution that fit best their business operations and sizes. And each solution is available for free of charge.
                    </p>
                    <div className="solutions-grid">
                        <div className="solution-card">
                            <h4><Smartphone size={20} /> EBM Mobile Application</h4>
                            <p>This is solution for micro and small non-VAT registered taxpayers with turnover less than twenty million by the time of application and is installed in smart phone with latest android version and with internal storage capacity from 8GB and above.</p>
                        </div>
                        <div className="solution-card">
                            <h4><Monitor size={20} /> EBM2.1 Client Software</h4>
                            <p>EBM2.1 Client Software is for large, medium, small or micro taxpayers either VAT registered or not. Taxpayer must possess a computing device (Desktop, laptop, tablet or POS, PDA) with latest windows version from 10.0.17 and above or android version 8.0 and above. The IOS and MacOS devices are not compatible with the current EBM software.</p>
                        </div>
                        <div className="solution-card">
                            <h4><Globe size={20} /> Online EBM</h4>
                            <p>This is a Web based invoicing solution for micro and small both VAT and non-VAT registered taxpayers selling only services and with turnover less than twenty million by the time of application.</p>
                        </div>
                        <div className="solution-card">
                            <h4><Settings size={20} /> VSDC: Virtual Sales Data Controller</h4>
                            <p>VSDC: is for taxpayers having their own private invoicing that adopts both online offline mode and after being certified by RRA, these systems are integrate with EBM system to issue certified sales invoices.</p>
                        </div>
                        <div className="solution-card">
                            <h4><Cloud size={20} /> OSDC: Online Sales Data Controller</h4>
                            <p>OSDC: Online sales data controller is for taxpayers having their own private invoicing that works only if connected on internet and after being certified by RRA, these systems are integrate with EBM system to issue certified sales invoices.</p>
                        </div>
                    </div>

                    <h3>How can taxpayers obtain EBM 2.1?</h3>
                    <p className="content-paragraph">
                        Taxpayers requesting EBM 2.1 must submit an application form, which can be found at <a href="https://myrra.rra.gov.rw/basic/login/indexLogin" target="_blank" rel="noopener noreferrer">https://myrra.rra.gov.rw/basic/login/indexLogin</a> and follow the steps of Login (existing myRRA user) and Sign Up (new MyRRA user).
                    </p>

                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-content">
                                <h4>Login to myRRA</h4>
                                <p className="content-paragraph">Once a taxpayer gets a username (TIN) and password, he/she logs in into myRRA as per the following screen:</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-content">
                                <h4>Access Login</h4>
                                <p className="content-paragraph">Click on LOGIN, enter the TIN and password;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-content">
                                <h4>Request Service</h4>
                                <p className="content-paragraph">Click service request button on the top right corner, then click EBM2.1 button;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">4</div>
                            <div className="step-content">
                                <h4>Submit Application</h4>
                                <p className="content-paragraph">Fill service information and attach the required documents then click Send button;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">5</div>
                            <div className="step-content">
                                <h4>Processing</h4>
                                <p className="content-paragraph">Processing of application by RRA staff;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">6</div>
                            <div className="step-content">
                                <h4>Registration</h4>
                                <p className="content-paragraph">If the application is accepted, click 'Registration' button and fill the following key information:</p>
                                <ul className="minimal-list">
                                    <li className="content-list-item">Serial No (Windows OS machine you can run this command: wmic bios get serial number in cmd command interface);</li>
                                    <li className="content-list-item">Model No (For example, HP Envy, Dell etc);</li>
                                    <li className="content-list-item">EBM Client Software: For windows OS users choose, EBM2.1 Installer. If you are intending to use Tablet, choose EBM2.1 Tablet (Android).</li>
                                </ul>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">7</div>
                            <div className="step-content">
                                <h4>Download Software</h4>
                                <p className="content-paragraph">Download the setup of EBM2.1 software as shown below. The software is automatically downloaded.</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">8</div>
                            <div className="step-content">
                                <h4>Install Software</h4>
                                <p className="content-paragraph">Unzip the file once the software is downloaded:</p>
                                <ul className="minimal-list">
                                    <li className="content-list-item">Right click on the file and then click Extract All;</li>
                                    <li className="content-list-item">Click Extract;</li>
                                    <li className="content-list-item">Double clicking EBM2xWPFSetupPRODUCTIONV23 file;</li>
                                    <li className="content-list-item">Click Next, then Install and Ok</li>
                                </ul>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">9</div>
                            <div className="step-content">
                                <h4>Confirm Installation</h4>
                                <p className="content-paragraph">Click Confirm and wait for 30 seconds;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">10</div>
                            <div className="step-content">
                                <h4>Initialize</h4>
                                <p className="content-paragraph">Click Initialize button;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">11</div>
                            <div className="step-content">
                                <h4>Launch EBM</h4>
                                <p className="content-paragraph">Click on EBM 2.1 icon shortcut to start using EBM;</p>
                            </div>
                        </div>

                        <div className="step">
                            <div className="step-number">12</div>
                            <div className="step-content">
                                <h4>Create Account</h4>
                                <p className="content-paragraph">Create the user accounts by providing User Id (TIN) and default password (rra123), then click Login Button</p>
                            </div>
                        </div>
                    </div>

                    <div className="requirements-box">
                        <h3>What do I require to obtain EBM 2.1?</h3>
                        <p>If you would like to obtain EBM 2.1, bring to RRA Headquarters:</p>
                        <div className="requirements-list">
                            <div className="requirement-item">
                                <span className="requirement-icon"><FileText size={20} /></span>
                                <span>RDB Business Registration Certificate</span>
                            </div>
                            <div className="requirement-item">
                                <span className="requirement-icon"><FileText size={20} /></span>
                                <span>VAT Registration Certificate for VAT registered taxpayers</span>
                            </div>
                            <div className="requirement-item">
                                <span className="requirement-icon"><Users size={20} /></span>
                                <span>If you are the owner of the company, your National ID or Passport</span>
                            </div>
                            <div className="requirement-item">
                                <span className="requirement-icon"><FileText size={20} /></span>
                                <span>If you are not the owner of the company, the Power of Attorney and National or Passport of the Owner</span>
                            </div>
                        </div>
                        <p className="content-paragraph note">
                            <strong>Note:</strong> Taxpayers will have EBM 2.1 installed on their machine. In addition, the user must first be trained how to use EBM 2.1.
                        </p>
                    </div>

                    <h3>What are the advantages of EBM Version 2.1 (EBM 2.1)?</h3>
                    <p className="content-paragraph">The advantages of EBM 2.1 include:</p>
                    <div className="advantages-grid">
                        <div className="advantage-item">
                            <h4><Download size={20} /> Automatic Data Extraction</h4>
                            <p className="content-paragraph">Extracting data automatically from suppliers also with EBM 2.1 and Customs, allowing the taxpayer to also copy and paste into the 'Purchases' and 'VAT Importation' tabs when completing the VAT annexures, making it quicker and easier for taxpayers to declare and pay VAT.</p>
                        </div>
                        <div className="advantage-item">
                            <h4><TrendingUp size={20} /> Supply Chain Visibility</h4>
                            <p className="content-paragraph">Providing the taxpayer with greater information over their own stock and supply chain;</p>
                        </div>
                        <div className="advantage-item">
                            <h4><CheckCircle size={20} /> Automatic Purchase Loading</h4>
                            <p className="content-paragraph">When an EBM 2.1 taxpayer makes a purchase with another domestic retailer and receives an EBM 2.1 invoice, this purchase will automatically be loaded to the buyer's EBM 2.1 as a purchase;</p>
                        </div>
                        <div className="advantage-item">
                            <h4><Shield size={20} /> Customs Integration</h4>
                            <p className="content-paragraph">When an EBM 2.1 taxpayer declares an import at customs, using the same TIN supplied for EBM 2.1, this import will automatically be loaded to the importer's EBM 2.1 as a purchase;</p>
                        </div>
                        <div className="advantage-item">
                            <h4><Settings size={20} /> Remote Support</h4>
                            <p className="content-paragraph">RRA provides free remote technical support for EBM 2.1. The 'Team View'/'Any Desk' function allowing the taxpayer and RRA to work remotely together to fix any problems, without needing to visit RRA offices.</p>
                        </div>
                        <div className="advantage-item">
                            <h4><Users size={20} /> Multiple User Accounts</h4>
                            <p>Multiple EBM 2.1 user accounts can be created for one enterprise. These accounts can be created with different user access rights, as required;</p>
                        </div>
                        <div className="advantage-item">
                            <h4><Wifi size={20} /> Internet Connectivity</h4>
                            <p>EBM 2.1 can be connected to the taxpayer's existing internet connection.</p>
                        </div>
                    </div>

                    <div className="process-box">
                        <h3>How can taxpayers copy sales data into the VAT Sales Annexure?</h3>
                        <p>
                            One of the advantages to using EBMs is that a monthly report containing all sales is available to be accessed online, and can be copied and pasted directly into the Sales tab of the VAT annexure when declaring. This reduces the time taken to complete the VAT annexures.
                        </p>
                        <div className="process-steps">
                            <div className="process-step">
                                <div className="step-icon"><Globe size={24} /></div>
                                <div className="step-text">
                                    <p>To view and download the EBM monthly reports, visit: <a href="https://ebm2.rra.gov.rw/" target="_blank" rel="noopener noreferrer">https://ebm2.rra.gov.rw/</a> follow the link and login to the EBM back office using the username (TIN) and password.</p>
                                    <p><strong>Note:</strong> If a taxpayer does not know their EBM back-office password, they should call the RRA call centre on 3004.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-icon"><Calculator size={24} /></div>
                                <div className="step-text">
                                    <p>Once logged in, the taxpayer can click 'VAT Annexure', select the relevant month, and click 'Excel Download'. This can then be copied and pasted into the sales tab of the VAT annexures, see page 245 for more details.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="resource-box">
                        <h3>Where can I find information about EBM 2.1 usage?</h3>
                        <p>
                            A client manual on the use of EBM 2.1 is available in the EBM section of the 'Domestic Tax Services' page on the RRA website at <a href="https://www.rra.gov.rw/en/ebm-electronic-billing-machine" target="_blank" rel="noopener noreferrer">https://www.rra.gov.rw/en/ebm-electronic-billing-machine</a>
                        </p>
                    </div>

                    <div className="info-section">
                        <h3>What is a Virtual Sales Data Controller (VSDC)?</h3>
                        <p>
                            A VSDC can be used to integrate local sales management systems/private billing system with the requirements of EBM 2.1.
                        </p>
                        <p>
                            Businesses can then continue to use their own retail management software package, while complying with the modalities of EBM requirements.
                        </p>
                        <div className="resource-links">
                            <p>
                                A client manual on the use of VSDC is available in the EBM section of the 'Domestic Tax Services' page on the RRA website at <a href="https://www.rra.gov.rw/en/ebm-electronic-billing-machine" target="_blank" rel="noopener noreferrer">https://www.rra.gov.rw/en/ebm-electronic-billing-machine</a>
                            </p>
                            <p>
                                <strong>For further information and training on EBM 2.1, please visit the RRA EBM 2.1 training centre at RRA HQ.</strong>
                            </p>
                        </div>
                    </div>

                    <h3>How do taxpayers use EBMs to provide EBM invoices?</h3>
                    <p>
                        EBMs must be used to produce EBM invoices for every sales transaction, whether business to business, business to government or businesses to final consumers.
                    </p>
                    <p>
                        The typical process for using original EBMs involves entering the quantity, price, and code of each item being sold. For sales to other businesses, the taxpayer must enter the client's TIN and the purchase code provided by the client to protect their TIN. For non-business clients, the taxpayer should enter the client's phone number instead.
                    </p>
                    <p>
                        Once all items in a transaction have been entered, the taxpayer must print the EBM invoice and provide it to the consumer. Alternatively, at the end of the business day, the taxpayer can print a daily report of all EBM invoices.
                    </p>

                    <h3>What is purchase code and how to request it?</h3>
                    <h4>Purchase code is used for buyer TIN protection</h4>
                    <p>
                        This feature was introduced by RRA to protect buyers' TINs as a security measure in the EBM system and to prevent misuse of buyer TINs. Therefore, no registered taxpayer is allowed to make purchases for resale purposes without a purchase code issued by the RRA system.
                    </p>

                    <h4>Process to request purchase code</h4>
                    <h5>Through USSD *800#</h5>
                    <p>These are some steps to be followed by the buyer for purchase code generation:</p>

                    <h4>Step 1:</h4>
                    <p>The buyer dials *800# in the calling menu of the telephone and press YES.</p>
                    <p>Welcome to M-declaration</p>
                    <p>Select language</p>
                    <p>1. English</p>
                    <p>2. Kinyarwanda</p>
                    <p>3. Press o to exit</p>

                    <h4>Step 2:</h4>
                    <p>Select 4 and press SEND to access EBM service</p>

                    <h4>Step 3:</h4>
                    <p>Select 2 to request code for purchase</p>
                    <p>Under purchase code request:</p>
                    <ul>
                        <li>Enter Buyer TIN: ex: 1222***</li>
                        <li>Press * to main menu</li>
                        <li>Press 00 to exit</li>
                    </ul>

                    <h4>Step 4:</h4>
                    <p>Enter the Seller TIN in the space provided</p>
                    <ul>
                        <li>Enter Seller TIN: ex: 1222***</li>
                        <li>Press * to main menu</li>
                        <li>Press 00 to exit</li>
                    </ul>

                    <h4>Step 5:</h4>
                    <p>Type 1 to confirm that the information provided is true and you need the purchase code</p>

                    <h4>Step 6:</h4>
                    <p>Receive the SMS containing the requested purchase code</p>
                    <p>Therefore, the received purchase code is given to the seller to generate invoice to buyer's TIN</p>

                    <h5>Through MyRRA</h5>
                    <p>https://myrra.rra.gov.rw/main/service/indexPurchaseInitiation</p>

                    <h4>Step 1:</h4>
                    <p>Access MyRRA portal</p>
                    <ul>
                        <li>Under the login page, click on button name [Click here to request purchase code]</li>
                        <li>User is redirected to purchase code request page</li>
                    </ul>

                    <h4>Step 2:</h4>
                    <p>Fill in the following information</p>
                    <ul>
                        <li>Enter Phone Authorized by Buyer</li>
                        <li>Enter Buyer TIN</li>
                        <li>Enter Seller TIN</li>
                    </ul>

                    <h4>Step 3:</h4>
                    <p>Click on 'Get Purchase Code' button</p>
                    <ul>
                        <li>System validates the information provided and generate purchase code if validation succeeded</li>
                        <li>Buyer get SMS containing the requested purchase code on the registered phone provided</li>
                    </ul>

                    <h3>What if the taxpayer enters an EBM invoice incorrectly, or wishes to cancel/refund or discount a transaction?</h3>
                    <p>
                        If a taxpayer wishes to issue a refund or makes a mistake when entering a transaction, they can cancel the entire invoice if it has already been approved. If the invoice is still pending approval, the taxpayer can adjust it by removing specific items, changing quantities, or cancelling it entirely. Additionally, any discounts should be entered during the sale registration process, before the invoice is approved.
                    </p>

                    <h3>What should taxpayers do if the EBM is not working?</h3>
                    <p>
                        If the EBM is not working for any reason, the taxpayer must notify RRA, issue handwritten invoices to consumers, and retain duplicates. Once the EBM is functional again, all handwritten invoices must be entered into the system. Further actions depend on the nature of the issue, as explained below.
                    </p>

                    <h3>What should taxpayers do if the machine with EBM installed is stolen?</h3>
                    <p>
                        If a machine with EBM installed is stolen or damaged due to a force majeure event (unforeseeable circumstances), the taxpayer must notify RRA in writing within six (6) hours. The notification must be accompanied by official proof from a competent authority confirming that the device where EBM 2.1 was installed was stolen.
                    </p>
                </section>

                <section className="content-section penalties-section">
                    <h2>EIS/EBMs Penalties and Fines</h2>
                    <p>
                        The penalties and fines relating to the non-compliance with EBM user obligations or misuse are explained below. These may be applied separately, or in addition to, any penalties and fines relating to Value Added Tax (VAT) explained on page 235.
                    </p>

                    <div className="penalty-card">
                        <h3>What are the penalties for a taxpayer who does not have an EIS/EBM, but is required to have?</h3>
                        <p>A taxpayer who does not have an EIS/EBM for a sales location that requires an EIS/EBM is subject to a penalty of:</p>
                        <div className="penalty-amounts">
                            <div className="penalty-item">
                                <span className="penalty-type">First-time offence:</span>
                                <span className="penalty-amount">FRW 200,000</span>
                            </div>
                            <div className="penalty-item">
                                <span className="penalty-type">Repeat offences:</span>
                                <span className="penalty-amount">FRW 400,000</span>
                            </div>
                        </div>
                    </div>

                    <div className="penalty-card">
                        <h3>What are the penalties for a taxpayer who fails to comply with any other EIS/EBM user obligations?</h3>
                        <p>A VAT taxpayer who fails to comply with any other five EIS/EBM user obligations, including indicating the true name of the goods, notify RRA of EIS/EBM failure and refraining from deleting invoices inappropriately, is subject to a penalty of:</p>
                        <div className="penalty-amounts">
                            <div className="penalty-item">
                                <span className="penalty-type">First-time offence:</span>
                                <span className="penalty-amount">FRW 200,000</span>
                            </div>
                            <div className="penalty-item">
                                <span className="penalty-type">Repeat offences:</span>
                                <span className="penalty-amount">FRW 400,000</span>
                            </div>
                        </div>
                    </div>

                    <div className="penalty-card">
                        <h3>What are the penalties for a taxpayer who has an EBM but fails to issue an EIS/EBM invoice?</h3>
                        <div className="penalty-types">
                            <div className="penalty-type-section">
                                <h4>VAT Taxpayers:</h4>
                                <p>A VAT taxpayer who has an operational EIS/EBM but fails to issue an EIS/EBM invoice when required is subject to a penalty of:</p>
                                <div className="penalty-amounts">
                                    <div className="penalty-item">
                                        <span className="penalty-type">First-time offence:</span>
                                        <span className="penalty-amount">10x the value of evaded VAT</span>
                                    </div>
                                    <div className="penalty-item">
                                        <span className="penalty-type">Repeat offences:</span>
                                        <span className="penalty-amount">20x the value of evaded VAT</span>
                                    </div>
                                </div>
                            </div>
                            <div className="penalty-type-section">
                                <h4>Non-VAT Taxpayers:</h4>
                                <p>A non-VAT taxpayer who has an operational EIS/EBM but fails to issue an EIS/EBM invoice when required is subject to a penalty of:</p>
                                <div className="penalty-amounts">
                                    <div className="penalty-item">
                                        <span className="penalty-type">First-time offence:</span>
                                        <span className="penalty-amount">2x the value of the transaction</span>
                                    </div>
                                    <div className="penalty-item">
                                        <span className="penalty-type">Repeat offences:</span>
                                        <span className="penalty-amount">4x the value of the transaction</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="example-box">
                            <h4>Example 36</h4>
                            <p>
                                Lucie is a VAT-registered taxpayer. Lucie is caught not issuing an EBM invoice for a FRW 59,000 transaction with VAT evaded of FRW 9,000. As it is her first offence, Lucie is subject to a penalty of:
                            </p>
                            <div className="calculation">
                                <p><strong>FRW 9,000 × 10 = FRW 90,000</strong></p>
                            </div>
                        </div>
                    </div>

                    <div className="penalty-card">
                        <h3>What are the penalties for a taxpayer who has an EIS/EBM but issues an undervalued EIS/EBM invoice?</h3>
                        <div className="penalty-types">
                            <div className="penalty-type-section">
                                <h4>VAT Taxpayers:</h4>
                                <p>A taxpayer who has an operational EIS/EBM but issues an undervalued EIS/EBM invoice is subject to a penalty of:</p>
                                <div className="penalty-amounts">
                                    <div className="penalty-item">
                                        <span className="penalty-type">First-time offence:</span>
                                        <span className="penalty-amount">10x the value of evaded VAT</span>
                                    </div>
                                    <div className="penalty-item">
                                        <span className="penalty-type">Repeat offences:</span>
                                        <span className="penalty-amount">20x the value of evaded VAT</span>
                                    </div>
                                </div>
                            </div>
                            <div className="penalty-type-section">
                                <h4>Non-VAT Taxpayers:</h4>
                                <p>A non-VAT taxpayer who has an operational EIS/EBM but fails to issue an EIS/EBM invoice when required is subject to a penalty of:</p>
                                <div className="penalty-amounts">
                                    <div className="penalty-item">
                                        <span className="penalty-type">First-time offence:</span>
                                        <span className="penalty-amount">2x the value of the transaction</span>
                                    </div>
                                    <div className="penalty-item">
                                        <span className="penalty-type">Repeat offences:</span>
                                        <span className="penalty-amount">4x the value of the transaction</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="penalty-card additional-penalties">
                        <h3>What other penalties can taxpayers be subject to for non-compliance with EIS/EBM requirements?</h3>
                        <p>Additional penalties available to RRA for non-compliance with EIS/EBM requirements can include:</p>
                        <div className="additional-penalties-list">
                            <div className="additional-penalty-item">
                                <span className="penalty-icon"><Ban size={20} /></span>
                                <span>Closure of business activities for a period of thirty (30) days.</span>
                            </div>
                            <div className="additional-penalty-item">
                                <span className="penalty-icon"><FileText size={20} /></span>
                                <span>Being barred from bidding for public tenders.</span>
                            </div>
                            <div className="additional-penalty-item">
                                <span className="penalty-icon"><Newspaper size={20} /></span>
                                <span>Being named in nationwide newspapers.</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default EisEbms;

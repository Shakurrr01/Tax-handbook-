import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Globe, FileText, Calculator, Truck, Shield, AlertTriangle, CheckCircle, ExternalLink, Building, Users, Package, DollarSign, Clock, MapPin, Phone, Mail } from 'lucide-react';

const Customs = () => {
    const { currentLanguage } = useLanguage();

    const content = {
        en: {
            title: "Customs",
            subtitle: "Understanding customs procedures, duties, and import/export processes in Rwanda",
            sections: [
                {
                    title: "Explanation of Customs",
                    subsections: [
                        {
                            title: "What is importing and exporting?",
                            content: [
                                "Importing is when goods are brought into Rwanda from an external country. Exporting is when goods are taken from Rwanda into an external country.",
                                "This Tax Handbooks aims to provide all the information required for taxpayers to import or export any goods. However, as taxes are often required on imports, there is a greater focus in this Tax Handbook on importing.",
                                "For comprehensive information on export-related processes, stakeholders are encouraged to consult the Rwanda Trade Portal. Detailed export procedures can be accessed at: https://rwandatrade.rw/"
                            ]
                        },
                        {
                            title: "Who can import or export?",
                            content: [
                                "Any taxpayer may import or export goods. No additional registration is required, but individuals or businesses without TINs must register with RDB or RRA as normal.",
                                "The majority of importing and exporting procedures are carried out by licensed companies called Clearing Agents on behalf of the taxpayers, see page 386 for more details."
                            ]
                        },
                        {
                            title: "What are Customs Duties?",
                            content: [
                                "In this Tax Handbook, customs duties are defined as all taxes, duties, levies and fees that are required to be paid to RRA on imported or exported goods.",
                                "Therefore, customs duties include:",
                                "• Taxes paid on imports that are also paid on domestic goods:",
                                "  - Value Added Tax (VAT)",
                                "  - Excise Duty",
                                "• Taxes that are specifically paid on imports:",
                                "  - Import Duty (ID)",
                                "  - Withholding Tax of 5% (WHT 5%)",
                                "  - Infrastructure Development Levy (IDL)",
                                "  - Strategic Reserves Levy (SRL)",
                                "  - African Union Levy (AUL)",
                                "  - Environmental levy on imported items that are packaged in plastic materials",
                                "  - Levy on petrol, gas oil and motor vehicles for road maintenance",
                                "• Taxes that are specifically paid on exports:",
                                "  - Export Duty on Raw Hides and Skins",
                                "  - Export Tax - Minerals",
                                "• Small fees on imports and exports:",
                                "  - Computer Processing Fee",
                                "  - Quality Inspection Fee (QIF)"
                            ]
                        },
                        {
                            title: "What is the East African Community Customs Union?",
                            content: [
                                "The East African Community (EAC) Customs Union is formed of Kenya, Tanzania, Uganda, Burundi, Southern Soudan, Democratic Republic of Congo and Rwanda. The main features of the EAC Customs Union are:",
                                "• A shared set of import duties applied on goods from countries outside the EAC. This is referred to as the Common External Tariff (CET), see page 372 for details.",
                                "• Zero rate of import duty, and no quotas, applied on goods from countries within the EAC with valid Certificates of Origin, see page 367 for details.",
                                "• Shared procedures, safety measures, valuation methods, exemptions, trade policy and terminology governed by the EAC Customs Management Act (CMA).",
                                "Rwanda is also a member of the Common Market for Eastern and Southern Africa (COMESA) free trade area."
                            ]
                        },
                        {
                            title: "What is the Rwanda electronic Single Window (ReSW)?",
                            content: [
                                "The ReSW is an online portal aimed at facilitating trade by ensuring all trade related information required by government institutions is submitted only once. This reduces the compliance burden and time taken when importing or exporting goods. The ReSW also increases transparency by clearly showing when information was submitted, changed or approved, and by whom.",
                                "The ReSW is used by Clearing Agents, Customs Officials and other government institutions as required. Clearing Agents use the ReSW on behalf of taxpayers during the importing and exporting process. For more details on Clearing Agents, see page 386."
                            ]
                        },
                        {
                            title: "How are imported and exported goods valued?",
                            content: [
                                "Imports are valued as Cost, Insurance and Freight (CIF). This is equal to the cost of the goods, the cost of any insurance paid on the goods and the freight costs of transporting the goods to the first point of entry of the EAC territory. Exports are valued as Free On Board (FOB). This is equal to the cost of the goods only.",
                                "Whether using the CIF or FOB valuation, the declared value must be supported by commercial invoices, as well as insurance and freight invoices where applicable.",
                                "If goods have been purchased in a foreign currency, declare the value in the currency of the invoice. The ReSW system then uses the National Bank of Rwanda (BNR) exchange rate to convert this into Rwandan francs."
                            ]
                        },
                        {
                            title: "What are Harmonised System (HS) Codes?",
                            content: [
                                "Harmonised System (HS) Codes are internationally standardized numerical codes used to classify traded products for customs, taxation, and statistical purposes. The importer provides a description of the type of goods to the Clearing Agent, who is trained to select the correct HS Code. Selecting the correct HS Code is important for ensuring the correct tariff rate and amount of tax to be declared and paid."
                            ]
                        }
                    ]
                },
                {
                    title: "Documents Required",
                    subsections: [
                        {
                            title: "What documents are required when importing or exporting?",
                            content: [
                                "The importing or exporting taxpayer must provide the Clearing Agent with valid documents proving the value and authenticity of their consignment.",
                                "The mandatory documents that taxpayers importing goods originating from within the EAC must provide are:",
                                "• Commercial Invoice or equivalent document - Showing the value and description of all goods within the consignment.",
                                "• Packing List - Lists the goods being transported within the consignment.",
                                "There are two additional mandatory documents that taxpayers importing goods originating from outside the EAC must provide to RRA:",
                                "• Freight Invoice - Showing the cost of transport and insurance for the consignment, if not included in the commercial invoice.",
                                "• Bill of Lading / Airway Bill - A contract between the owner of the ship / plane transporting the consignment and the importing taxpayer.",
                                "The only mandatory document that taxpayers exporting goods must provide to RRA:",
                                "• Commercial Invoice or equivalent document - Showing the value and description of all goods within the consignment."
                            ]
                        }
                    ]
                },
                {
                    title: "Customs Channels",
                    subsections: [
                        {
                            title: "What are the different Customs channels?",
                            content: [
                                "After import or export declarations have been submitted and paid, the Rwanda electronic Single Window (ReSW) system assigns the consignment to a Customs channel. The Customs channel refers to the level of verification from Customs Officers required for that consignment.",
                                "The ReSW uses a risk management system to assign Customs channels depending upon the customs facility scheme (AEO, Gold Card), the past history of the taxpayer, and the types of goods amongst other factors. However, Customs Officers are authorised to carry out surprise checks or additional verifications regardless of the assigned Customs channel.",
                                "The Customs channels are:",
                                "• Green – No verification, immediate release of goods, no post-clearance audit",
                                "• Blue – No verification, immediate release of goods, available to taxpayers with history of correct compliance, scope for post-clearance audit",
                                "• Yellow – Documentary verification, scope for post-clearance audit",
                                "• Red – Documentary and physical verification, scope for post-clearance audit"
                            ]
                        }
                    ]
                },
                {
                    title: "Customs Duties",
                    subsections: [
                        {
                            title: "What are the different Customs Duties?",
                            content: [
                                "The full list of customs duties is displayed on page 361. The rates and bases of each type are described below.",
                                "Import Duty is a tax paid specifically on imported goods originating from outside of the EAC. The EAC Customs Union ensures a zero (0%) rate of Import Duty on all imports on goods originating from within the EAC.",
                                "The EAC Customs Union means that the rates of import duty are agreed in the Common External Tariff (CET). The CET sets Import Duty rates on a product-by-product basis for each HS Code.",
                                "The Common External Tariff (CET) applies a range of import duty rates across four tariff bands, with rates varying from a minimum of 0% to a maximum of 35%, depending on the type of goods:",
                                "• Capital goods and raw materials = 0%",
                                "• Intermediate goods = 10%",
                                "• Finished goods = 25%",
                                "• Finished goods available in EAC = 35%"
                            ]
                        }
                    ]
                },
                {
                    title: "Clearing Agents",
                    subsections: [
                        {
                            title: "What are Clearing Agents?",
                            content: [
                                "A clearing agent (or customs agent) is a company licensed to transact any business related to the import or export of goods. Clearing agents interact with the revenue authority on behalf of the taxpayer. Clearing agents are trained and licensed by the revenue authority ensuring that all customs procedures are followed correctly.",
                                "There are 236 clearing agents licensed to operate by RRA as of May 2024. For the full list, see the RRA website at: https://www.rra.gov.rw/en/customs-services/licencing-of-agents/updated-list-of-clearing-agencies"
                            ]
                        },
                        {
                            title: "Who needs to contract Clearing Agents?",
                            content: [
                                "Any taxpayer wishing to import or export goods valued at more than FRW 500,000 is required to contract a clearing agent to carry out the importation or exportation process on their behalf."
                            ]
                        }
                    ]
                },
                {
                    title: "Border Posts and Dry Ports",
                    subsections: [
                        {
                            title: "What are Border Posts and Dry Ports?",
                            content: [
                                "Importing and exporting of goods can only be done at authorised customs border posts, customs offices outside Rwanda, virtual offices in partner states and dry ports. Border posts are customs offices at the border with a neighbouring country, whilst dry ports are inland customs offices. There are RRA customs offices outside Rwanda at Dar Es Salaam, Eldoret and Mombasa.",
                                "The list of currently operating customs border posts and dry ports is displayed on page 392. However, Customs Administration is receptive to taxpayers' behaviour, and may open or close border posts depending upon demand and the frequency of trade. Taxpayers may contact customs to request to import or export through other potential border posts."
                            ]
                        }
                    ]
                },
                {
                    title: "Facilitation Schemes",
                    subsections: [
                        {
                            title: "What are the available taxpayer facilitation schemes?",
                            content: [
                                "RRA recognises the importance of trade to Rwanda's development. Therefore, RRA has implemented many additional schemes to facilitate taxpayers in the import and export process. Each of these are discussed in more detail below, and include:",
                                "For small scale traders:",
                                "• Simplified Trade Regime (Simplified Customs Declaration and Simplified EAC Certificate of Origin)",
                                "For frequent, compliant traders:",
                                "• Gold Card Scheme",
                                "• Authorised Economic Operator",
                                "• Pre-payment facility",
                                "• Compliance Certificate (Quitus Fiscal)",
                                "For certain types of goods:",
                                "• Pre-clearance facility",
                                "• Immediate Release of Goods",
                                "• Duty Remission scheme",
                                "For any taxpayers:",
                                "• Cargo Tracking System",
                                "• Mobile Cargo Scanners"
                            ]
                        }
                    ]
                },
                {
                    title: "Importing Motor Vehicles",
                    subsections: [
                        {
                            title: "What is the process for importing motor vehicles?",
                            content: [
                                "Imported motor vehicles must be declared at 'DPW – Masaka, Magerwa - Gikondo' Dry Port. If the motor vehicle does not have a number plate, they will receive a transit number plate until the process is completed.",
                                "Once at DPW – Masaka or Magerwa - Gikondo, the process for declaring imported motor vehicles is similar to declarations of other types of goods. The only difference is the additional step of registration of the motor vehicle.",
                                "Registration of the motor vehicle first requires the owner to have a unique Taxpayer Identification Number (TIN). If they do not already have a TIN, they are provided with one. Secondly, the owner must provide a passport photo and either a Rwandan ID card or passport.",
                                "Finally, they are registered as owner of the motor vehicle, and provided with a Rwandan number plate and 'Yellow Card' logbook. This initial registration service and the provision of the number plate has already been paid for within the Motor Vehicle Registration Fee (MVF)."
                            ]
                        }
                    ]
                },
                {
                    title: "Customs Penalties and Fines",
                    subsections: [
                        {
                            title: "What law governs Customs Penalties?",
                            content: [
                                "Penalties for Customs offences concerning both imports and exports are listed in Articles from 93 to 218 of the EAC Customs Management Act (CMA). This Tax Handbook gives some examples of the offences and penalties. The latest version of the EAC CMA is available on the RRA website at: https://rwandatrade.rw/media/EAC%20Customs%20Management%20Act%20-%20Rev%202009.pdf",
                                "Note that penalties described as 'not exceeding' may be reduced through amicable agreement with the taxpayer."
                            ]
                        }
                    ]
                }
            ],
            examples: [
                {
                    title: "Example 79 - CIF Calculation",
                    content: "Rukundo is importing a consignment of mobile phones from Japan. The cost of the mobile phones was USD 30,000 (thirty thousand US dollars). He paid an additional USD 400 (four hundred US dollars) to transport the consignment to the first point of entry of the EAC, in this case, the port of Mombasa in Kenya. He also paid USD 150 to insure the goods during transportation to the port of Mombasa. On the day of declaration, the exchange rate is USD 1: 900 FRW. Therefore, the CIF value of his import declaration is: CIF = (USD 30,000 + USD 400 + USD 150) * 900 = FRW 27,495,000."
                },
                {
                    title: "Example 80 - HS Code Selection",
                    content: "Amahoro is importing scotch whisky of 40% alcoholic volume from the United Kingdom. She describes this to the Clearing Agent who correctly selects the HS Code: 2208.30.00 – 'Whiskies' within the 'Beverages, Spirits and Vinegar' chapter."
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
                            <Globe size={24} />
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
                        {section.subsections.map((subsection, subsectionIndex) => (
                            <div key={subsectionIndex} className="subsection">
                                <h3 className="subsection-title">{subsection.title}</h3>
                                <div className="subsection-content">
                                    {subsection.content.map((paragraph, paragraphIndex) => (
                                        <p key={paragraphIndex} className="content-paragraph">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </section>
                ))}

                <section className="content-section">
                    <h2 className="content-heading">Examples</h2>
                    {currentContent.examples.map((example, exampleIndex) => (
                        <div key={exampleIndex} className="example-card">
                            <h3 className="example-title">{example.title}</h3>
                            <p className="example-content">{example.content}</p>
                        </div>
                    ))}
                </section>

                <section className="content-section">
                    <h2 className="content-heading">Quick Reference</h2>
                    <div className="quick-reference-grid">
                        <div className="reference-card">
                            <div className="reference-icon">
                                <ExternalLink size={20} />
                            </div>
                            <div className="reference-content">
                                <h3>Rwanda Trade Portal</h3>
                                <p>Detailed export procedures and information</p>
                                <a href="https://rwandatrade.rw/" target="_blank" rel="noopener noreferrer" className="external-link">
                                    Visit Portal →
                                </a>
                            </div>
                        </div>
                        <div className="reference-card">
                            <div className="reference-icon">
                                <FileText size={20} />
                            </div>
                            <div className="reference-content">
                                <h3>EAC Rules of Origin</h3>
                                <p>Criteria for goods originating from EAC partner states</p>
                                <a href="https://www.rra.gov.rw/fileadmin/user_upload/eac_rules_of_origin_2015.pdf" target="_blank" rel="noopener noreferrer" className="external-link">
                                    Download PDF →
                                </a>
                            </div>
                        </div>
                        <div className="reference-card">
                            <div className="reference-icon">
                                <Calculator size={20} />
                            </div>
                            <div className="reference-content">
                                <h3>Common External Tariff</h3>
                                <p>Import duty rates for different product categories</p>
                                <a href="https://www.rra.gov.rw/fileadmin/user_upload/EAC_CET_2022_version_JULY_23.pdf" target="_blank" rel="noopener noreferrer" className="external-link">
                                    View CET →
                                </a>
                            </div>
                        </div>
                        <div className="reference-card">
                            <div className="reference-icon">
                                <Users size={20} />
                            </div>
                            <div className="reference-content">
                                <h3>Clearing Agents List</h3>
                                <p>Licensed clearing agents for import/export procedures</p>
                                <a href="https://www.rra.gov.rw/en/customs-services/licencing-of-agents/updated-list-of-clearing-agencies" target="_blank" rel="noopener noreferrer" className="external-link">
                                    View List →
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Customs;

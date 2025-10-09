import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Package, DollarSign, FileText, AlertTriangle, Factory } from 'lucide-react';

const ExciseDuty = () => {
  const { currentLanguage } = useLanguage();

  const content = {
    en: {
      title: "Excise Duty",
      description: "Complete guide to Excise Duty including explanation, declaration process, and compliance requirements",
      sections: [
        {
          title: "What is Excise Duty?",
          content: [
            "Excise Duty is a tax applied to specific products. This means that it is able to discourage consumption with negative social impacts. This can reduce the costs of healthcare and policing, whilst raising significant revenues for further government spending. As Excise Duties are charged on the consumption of certain products, it is also referred to as a 'excise tax'."
          ]
        },
        {
          title: "Who must register for Excise Duty?",
          content: [
            "Any manufacturer or importer of a product that is subject to Excise Duty by the law is required to declare and pay Excise Duty. There is no threshold on company size for Excise Duty. A taxpayer who manufactures taxable products must declare and pay Excise Duty regardless of the size of the business."
          ]
        },
        {
          title: "What are the obligations of taxpayers registered for Excise Duty?",
          content: [
            "The obligations of Excise Duty registered taxpayers are detailed in Chapter 2, section one of the Law Nº 011/2025 Of 27/05/2025 Establishing the Excise Duty. Excise Duty registered taxpayers must:",
            [
              "Keeping registers",
              "Affixing a tax stamp on a taxable product",
              "Submission to the Tax Administration of a reconciliation statement on the usage of tax stamps",
              "Keeping books of accounts"
            ]
          ]
        },
        {
          title: "Who pays Excise Duty?",
          content: [
            "Excise Duty is paid by the manufacturer or importer of the taxable products. However, it is expected that these costs will be passed onto consumers in the form of higher selling prices."
          ]
        },
        {
          title: "What are the valuation methods of Excise Duty?",
          content: [
            "The rates of excise duties can be charged on a 'specific', 'ad valorem' or 'mixed' basis as follows:",
            [
              "A specific Excise Duty charges a certain amount of tax per unit of the product. For example, Excise Duty is charged on premium oil in Rwanda at a rate of FRW 183 per litre.",
              "An ad valorem Excise Duty charges a percentage of the taxable value of the product. For example, Excise Duty is charged on beer in Rwanda at 65% of the taxable value.",
              "A mixed Excise Duty charges both a certain amount of tax per unit and as a percentage of the taxable value of the product. For example, Excise Duty is charged on cigarettes in Rwanda at a rate of 36% of the retail price in addition to FRW 230 per pack of 20 individual cigarettes."
            ]
          ]
        },
        {
          title: "What are the taxable products and rates of Excise Duty?",
          content: [
            "The tax rates for Excise Duty vary depending upon the product. The taxable base for ad valorem Excise Duty on locally manufactured products is calculated according to the selling price, excluding all other taxes.",
            "The rates of Excise Duty are the same for both domestic and imported products."
          ]
        },
        {
          title: "Examples",
          content: [
            "Example 37: Amahoro produces fruit juice. In one tax period she manufactures and sells 10,000 small bottles for a pre-tax selling price of FRW 400 each for a total taxable sale during that tax period of FRW 4,000,000. Amahoro must pay ad valorem Excise Duty of: FRW 4,000,000 * 10% = FRW 400,000.",
            "Example 38: Ubumwe produces cigarettes. In one tax period he manufactures and sells 400 packs (of 20 cigarettes) for a pre-tax selling price of FRW 300 each for a total taxable sale during that tax period of FRW 120,000. Ubumwe must pay mixed Excise Duty of: (FRW 120,000 * 36%) + (400 * FRW 230) = FRW 135,200.",
            "Example 39: Lucie produces banana wine using ingredients sourced in Rwanda. In one tax period she manufactures and sells 200 bottles for a pre-tax selling price of FRW 850 each for a total taxable sale during that period of FRW 170,000. Lucie must pay ad valorem Excise Duty of: FRW 170,000 * 40% = FRW 68,000."
          ]
        },
        {
          title: "When is the deadline to declare and pay Excise Duty?",
          content: [
            "Excise Duty is declared on a monthly basis and must be declared and paid within five days after the end of each tax period."
          ]
        },
        {
          title: "What are the exemptions for Excise Duty?",
          content: [
            "The following goods are exempt from Excise Duty:",
            [
              "Goods for charitable organizations",
              "Vehicles assembled in Rwanda",
              "One personal vehicles of a returning Rwandan diplomat",
              "One vehicle of a Rwandan returnee or any other person returning back from a foreign country who fulfils exemption conditions set forth under the Customs Law",
              "Minibus and bus that can carry not less than 14 persons, lorries and single cabin pickups manufactured to carry goods, refrigerating vehicles, tourist vehicles, ambulances and vehicles designed for persons with disabilities",
              "Products which are specifically manufactured for export",
              "Products which are sold to duty free shops and other specific persons legally determined"
            ]
          ]
        },
        {
          title: "Should Excise Duty be paid on exports?",
          content: [
            "Taxable products are exempt from Excise Duty if they were specifically manufactured for export."
          ]
        },
        {
          title: "What are tax stamps?",
          content: [
            "A tax stamp is a sign affixed on some products subject to Excise Duty to show retailers and consumers that excise duty has been paid. The products requiring tax stamps are cigarettes (each pack of 20 cigarettes), wines and liquors (each bottle). Tax stamps can be purchased (at cost price) from RRA. Call 3004 for details on purchasing tax stamps."
          ]
        }
      ],
      declaration: {
        title: "Declaring Excise Duty",
        content: [
          "The declaration process for Excise Duty is similar to other domestic taxes, see the guide to Declaring Domestic Taxes using E-Tax for more details.",
          "Annexures",
          "Firstly, download the Excise Duty Annexures from the E-Tax website. The Excise Annexure file has two tabs.",
          "Raw Materials Tab",
          "This tab is applicable for all taxpayers to record their register of raw materials used in the manufacturing of taxable products during the tax period.",
          "Each raw material used for production of each product on each date is required to have its own row in the annex. For example, if two raw materials are used to produce two separate products on eight days of production, then (2 * 2 * 8 = 32) 32 rows are required in the annexure.",
          "The following information must be completed:",
          [
            "Product Name – Enter the type or brand of product that is being produced",
            "Production Date – Enter the date of production in dd/mm/yyyy format",
            "Name of the Raw Materials Used – Enter the name of the manufactured product",
            "Opening Stock – Enter the opening stock (in given units) of the raw material at the beginning of that day's production",
            "Quantity of Raw materials locally purchased – Enter the units of raw material used purchased locally",
            "Quantity of Raw materials imported - Enter the units of raw material used purchased abroad",
            "Quantities Used for Production – Enter the amount of stock (in given units) of the raw material during that day's production",
            "Quantities Spoiled – Enter the amount of stock (in given units) of the raw material that was spoiled during that day's production",
            "Closing Stock – Enter the amount of stock (in given units) of the raw material remaining at the end of that day's production"
          ],
          "Excise Tab",
          "This tab is applicable for all taxpayers to record their sales of taxable products sold during the tax period. There are different Excise tabs for cigarette, telephone and for other excisable products.",
          "Each product type sold on each date for each specific unit price is required to have its own row in the annex. For example, if two different sized products of the same brand are sold on the same day, these are required to have two separate rows.",
          "The following information must be completed:",
          [
            "Date of Delivery – Enter the exit date",
            "Item Name – Enter excisable product name",
            "Container Type – Select the type of the container",
            "Quantity per container produced(ml/gr) – Enter the number of units in a single container",
            "Unit of measurement - Select either (ml) for millilitre or (gr) for milligram",
            "Package type – Select one of the listed package types",
            "Quantity in the package – Enter the number of units of the product in a package",
            "Total Packages in Stores – Enter the number of units of package produced in the store",
            "Total Package Out of Factory – Enter the number of the package to be sold",
            "Quantity Out of Factory – Convert the number of units to be sold into Kilograms or litres",
            "Total Adjustment – Enter converted number of units to be sold into litres or kilograms",
            "Total Export – Enter converted number of units to be sold outside the country",
            "Total Taxable Units – Enter the number of units to be sold minus the number of units to be sold outside the country",
            "Unit price – Enter the value of recorded units",
            "Total Taxable Value – Enter the product of unit price times total taxable units",
            "Tax Due – Enter the total tax due of all units sold",
            "Package in KG/Liter remaining in Stock – Enter the number of units that are not yet sold and remain in the factory"
          ],
          "Excise Declaration",
          "Once all the Excise Duty annexures have been completed, validated and saved in the folder C:/RRA in the user's local machine, the taxpayer can return to E-Tax to complete the Excise Duty declaration.",
          "The Excise Duty declaration requires similar data to the Excise Duty Annexures that have previously been completed. The important distinction is that in the Excise Duty declaration, the total combined values for all transactions during that tax period must be entered. Once all relevant white boxes have been entered, click 'save' to calculate the grey boxes automatically.",
          "Example 40: Excise declaration is entered below. The Excise Duty due for this taxpayer in this tax period is FRW 192,000.",
          "After saving the Excise Duty declaration form, upload the Excise Duty annexures and then compare with the Excise Duty declaration form. Once all the annexures and declaration values are equal, correct and certified, click to 'Submit' the declaration.",
          "Click 'View Acknowledgement Receipt' to view the RRA reference number and the total tax due that are required for payment. Remember that payment must also be made before the deadline to avoid penalties and fines."
        ]
      },
      penalties: {
        title: "Penalties and Fines",
        content: [
          "What are the penalties for failing to keep a tax stamp register?",
          "A domestic producer or importer who does not keep stamp registers, records or related documents, or stamp reconciliation statements is subject to an administrative fine between one million Rwandan francs (FRW 1,000,000) and two million Rwandan francs (FRW 2,000,000).",
          "What are the consequences for incorrectly applying tax stamps?",
          "A domestic producer or importer of products who does not affix tax stamps to appropriate products, affixes tax stamps incorrectly, or sells products which are subject to excise duty without tax stamps is, upon conviction, subject to a fine of between one million Rwandan francs (FRW 1,000,000) and two million Rwandan francs (FRW 2,000,000) or to imprisonment for a term of six (6) months to one (1) year.",
          "When the perpetrator of the offence referred to in this Article is a person other than an individual, such a person is liable to a fine of not less than FRW 5,000,000 but not more than FRW 10,000,000. In case of recidivism within a period not exceeding two years, the fine is doubled."
        ]
      }
    }
  };

  const currentContent = content[currentLanguage] || content.en;

  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <Package size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">{currentContent.title}</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                {currentContent.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* Explanation Section */}
        <section className="content-section">
          <h2>Explanation of Excise Duty</h2>
          {currentContent.sections.map((section, index) => (
            <div key={index}>
              <h3>{section.title}</h3>
              {section.content.map((item, itemIndex) => (
                <div key={itemIndex}>
                  {typeof item === 'string' ? (
                    <p className="content-paragraph">{item}</p>
                  ) : Array.isArray(item) ? (
                    <ul className="minimal-list">
                      {item.map((listItem, listIndex) => (
                        <li key={listIndex} className="content-list-item">{listItem}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* Declaration Section */}
        <section className="content-section">
          <h2>{currentContent.declaration.title}</h2>
          {currentContent.declaration.content.map((item, index) => (
            <div key={index}>
              {typeof item === 'string' ? (
                item.startsWith('Example') || item.startsWith('The following') || item.startsWith('Raw Materials') || item.startsWith('Excise') || item.startsWith('Annexures') ? (
                  <h3>{item}</h3>
                ) : (
                  <p className="content-paragraph">{item}</p>
                )
              ) : Array.isArray(item) ? (
                <ul className="minimal-list">
                  {item.map((listItem, listIndex) => (
                    <li key={listIndex} className="content-list-item">{listItem}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </section>

        {/* Penalties Section */}
        <section className="content-section">
          <h2>{currentContent.penalties.title}</h2>
          {currentContent.penalties.content.map((item, index) => (
            <div key={index}>
              {typeof item === 'string' ? (
                item.startsWith('What are') || item.startsWith('When the') ? (
                  <h3>{item}</h3>
                ) : (
                  <p className="content-paragraph">{item}</p>
                )
              ) : null}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default ExciseDuty;

import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { TrendingUp } from 'lucide-react';

const CapitalGainsTax = () => {
  const { currentLanguage } = useLanguage();

  const content = {
    en: {
      title: "Capital Gains Tax",
      subtitle: "Complete guide to capital gains tax on asset transfers",
      sections: [
        {
          title: "Explanation of Capital Gains Tax",
          content: [
            {
              type: "heading",
              text: "What is Capital Gains Tax?"
            },
            {
              type: "paragraph",
              text: "Capital Gains Tax applies to the profit from the sale or transfer of shares, licenses, debt instruments, options, guarantees and similar assets."
            },
            {
              type: "paragraph",
              text: "Capital Gains Tax ensures that shareholders pay tax on the income gained at the point of sale of these assets."
            },
            {
              type: "heading",
              text: "Who must register for Capital Gains Tax?"
            },
            {
              type: "paragraph",
              text: "The tax on profit from the sale of shares is withheld, declared and paid by the company whose shares were sold."
            },
            {
              type: "heading",
              text: "What is the tax rate of Capital Gains Tax?"
            },
            {
              type: "paragraph",
              text: "The tax rate of Capital Gains Tax is 10%. This is charged on the basis of the profit from the sale of shares, licenses, debt instruments, options, guarantees and similar assets where profit equals sale price minus purchase price."
            },
            {
              type: "heading",
              text: "When is the deadline to declare and pay Capital Gains Tax?"
            },
            {
              type: "paragraph",
              text: "Capital Gains tax must be declared and paid by the 15th of the month after the transaction was made."
            },
            {
              type: "paragraph",
              text: "However, as Capital Gains Tax is declared on a case-by-case basis, companies do not have to wait for the deadline to declare and pay. It is recommended to declare and pay Capital Gains Tax as soon as possible after making the transaction."
            }
          ]
        },
        {
          title: "Declaring Capital Gains Tax",
          content: [
            {
              type: "paragraph",
              text: "The declaration process for Capital Gains Tax is the same as for other Withholding Taxes as explained on page 276. The 'Withholdings' tab of the Withholding annexure must be completed, validated and saved as normal."
            },
            {
              type: "paragraph",
              text: "The Capital Gains declaration form is selected by choosing 'WOP – CAPITAL GAINS'. Complete the declaration form, upload the annexure and submit the declaration as normal."
            },
            {
              type: "paragraph",
              text: "In the withholding taxes declaration forms, the total combined values for all transactions for the withholding type during that tax period must be entered. Once all relevant white boxes have been entered, click 'save' to calculate the grey boxes automatically."
            }
          ]
        },
        {
          title: "Example 54",
          content: [
            {
              type: "paragraph",
              text: "A share sold at FRW 150,000 was acquired at FRW 140,000. This attracts a withholding tax of 10% on the increase in value of shared sold (FRW 150,000- FRW 140,000) *10%. The Capital Gains Tax due for the transaction in this tax period is FRW 1,000."
            }
          ]
        }
      ]
    },
    fr: {
      title: "Impôt sur les Plus-Values",
      subtitle: "Guide complet de l'impôt sur les plus-values sur les transferts d'actifs",
      sections: [
        {
          title: "Explication de l'Impôt sur les Plus-Values",
          content: [
            {
              type: "heading",
              text: "Qu'est-ce que l'Impôt sur les Plus-Values ?"
            },
            {
              type: "paragraph",
              text: "L'Impôt sur les Plus-Values s'applique au profit de la vente ou du transfert d'actions, de licences, d'instruments de dette, d'options, de garanties et d'actifs similaires."
            },
            {
              type: "paragraph",
              text: "L'Impôt sur les Plus-Values garantit que les actionnaires paient des impôts sur le revenu gagné au moment de la vente de ces actifs."
            },
            {
              type: "heading",
              text: "Qui doit s'inscrire à l'Impôt sur les Plus-Values ?"
            },
            {
              type: "paragraph",
              text: "L'impôt sur le profit de la vente d'actions est retenu, déclaré et payé par l'entreprise dont les actions ont été vendues."
            },
            {
              type: "heading",
              text: "Quel est le taux d'imposition de l'Impôt sur les Plus-Values ?"
            },
            {
              type: "paragraph",
              text: "Le taux d'imposition de l'Impôt sur les Plus-Values est de 10%. Ceci est facturé sur la base du profit de la vente d'actions, de licences, d'instruments de dette, d'options, de garanties et d'actifs similaires où le profit équivaut au prix de vente moins le prix d'achat."
            },
            {
              type: "heading",
              text: "Quand est la date limite pour déclarer et payer l'Impôt sur les Plus-Values ?"
            },
            {
              type: "paragraph",
              text: "L'impôt sur les plus-values doit être déclaré et payé avant le 15 du mois suivant la transaction."
            },
            {
              type: "paragraph",
              text: "Cependant, comme l'Impôt sur les Plus-Values est déclaré au cas par cas, les entreprises n'ont pas à attendre la date limite pour déclarer et payer. Il est recommandé de déclarer et payer l'Impôt sur les Plus-Values dès que possible après avoir effectué la transaction."
            }
          ]
        },
        {
          title: "Déclaration de l'Impôt sur les Plus-Values",
          content: [
            {
              type: "paragraph",
              text: "Le processus de déclaration de l'Impôt sur les Plus-Values est le même que pour les autres Impôts de Retenue à la Source comme expliqué à la page 276. L'onglet 'Retenues' de l'annexe de Retenue à la Source doit être complété, validé et sauvegardé normalement."
            },
            {
              type: "paragraph",
              text: "Le formulaire de déclaration de Plus-Values est sélectionné en choisissant 'WOP – CAPITAL GAINS'. Complétez le formulaire de déclaration, téléchargez l'annexe et soumettez la déclaration normalement."
            },
            {
              type: "paragraph",
              text: "Dans les formulaires de déclaration d'impôts de retenue à la source, les valeurs totales combinées pour toutes les transactions pour le type de retenue pendant cette période fiscale doivent être saisies. Une fois que toutes les cases blanches pertinentes ont été saisies, cliquez sur 'sauvegarder' pour calculer automatiquement les cases grises."
            }
          ]
        },
        {
          title: "Exemple 54",
          content: [
            {
              type: "paragraph",
              text: "Une action vendue à 150 000 FRW a été acquise à 140 000 FRW. Ceci attire une retenue à la source de 10% sur l'augmentation de valeur de l'action vendue (150 000 FRW - 140 000 FRW) *10%. L'Impôt sur les Plus-Values dû pour la transaction dans cette période fiscale est de 1 000 FRW."
            }
          ]
        }
      ]
    },
    rw: {
      title: "Musoro w'Inyungu",
      subtitle: "Ubuyobozi buuzuye bwo ku Musoro w'Inyungu ku bihindurwa by'umutungo",
      sections: [
        {
          title: "Gusobanura ku Musoro w'Inyungu",
          content: [
            {
              type: "heading",
              text: "Ni iki Musoro w'Inyungu?"
            },
            {
              type: "paragraph",
              text: "Musoro w'Inyungu ukoreshwa ku nyungu zivuka mu kugurisha cyangwa guhindura amasosiyete, uburenganzira, ibikoresho by'inguzanyo, amahitamo, ubwishingizi n'ibindi bintu bimeze nk'ibyo."
            },
            {
              type: "paragraph",
              text: "Musoro w'Inyungu ugaragaza ko abanyamigabane bishyura umusoro ku nyungu zibonye igihe bagurisha ibyo bintu."
            },
            {
              type: "heading",
              text: "Ni nde ugomba kwiyandikisha ku Musoro w'Inyungu?"
            },
            {
              type: "paragraph",
              text: "Umusoro ku nyungu zivuka mu kugurisha amasosiyete ufata, uraguza kandi urakishyura na sosiyete yagurishijwe amasosiyete yayo."
            },
            {
              type: "heading",
              text: "Ni ikihe gipimo cy'umusoro w'Inyungu?"
            },
            {
              type: "paragraph",
              text: "Gipimo cy'umusoro w'Inyungu ni 10%. Iki gipimo gikoreshwa ku nyungu zivuka mu kugurisha amasosiyete, uburenganzira, ibikoresho by'inguzanyo, amahitamo, ubwishingizi n'ibindi bintu bimeze nk'ibyo aho inyungu zingana n'igiciro cyo kugurisha gusubira ku giciro cyo kugura."
            },
            {
              type: "heading",
              text: "Ni ryari ugihe cyo guza no kwishyura Musoro w'Inyungu?"
            },
            {
              type: "paragraph",
              text: "Musoro w'Inyungu ugomba guzwa no kwishyura mbere y'ukwezi kwa 15 nyuma y'uko gahunda yabaye."
            },
            {
              type: "paragraph",
              text: "Ariko, kuko Musoro w'Inyungu uraguza buri gahunda, sosiyete ntizigomba gutegereza ugihe cyo guza no kwishyura. Bihangane guza no kwishyura Musoro w'Inyungu vuba vuba nyuma y'uko gahunda yabaye."
            }
          ]
        },
        {
          title: "Guzwa Musoro w'Inyungu",
          content: [
            {
              type: "paragraph",
              text: "Uburyo bwo guza Musoro w'Inyungu ni bwo bwo bwo ku mindi Misoro y'Ukwishyura nk'uko byasobanuwe ku huzu rwa 276. Tabu ya 'Kwishyura' y'inyandiko y'inyongera y'Ukwishyura igomba gukururwa, guhanaguza kandi gukubika nk'uko bimeze."
            },
            {
              type: "paragraph",
              text: "Ifishi y'inyandiko y'Umusoro w'Inyungu ihitamo ukugira 'WOP – CAPITAL GAINS'. Kururira ifishi y'inyandiko, wongeremo inyandiko y'inyongera kandi uhereze inyandiko nk'uko bimeze."
            },
            {
              type: "paragraph",
              text: "Mu mafishi y'inyandiko y'Umusoro w'Ukwishyura, amanota yose yiyunze yose y'ibikorwa byose by'ubwoko bwo kwishyura mu gihe cy'umusoro cyo cyose agomba kwinjizwa. Igihe amashami yose y'umweru y'ukuri yinjijwe, kanda 'kubika' kugira ngo ubare amashami y'urugero mu buryo bwikora."
            }
          ]
        },
        {
          title: "Urugero 54",
          content: [
            {
              type: "paragraph",
              text: "Isosiyete yaguriwe ku FRW 150,000 yabonye ku FRW 140,000. Iki kitera umusoro w'ukwishyura wa 10% ku kwiyongera kw'agaciro k'isosiyete yaguriwe (FRW 150,000- FRW 140,000) *10%. Musoro w'Inyungu ugomba kwishyurwa ku gahunda muri iki gihe cy'umusoro ni FRW 1,000."
            }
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
              <TrendingUp size={24} />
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
            <h2>{section.title}</h2>
            {section.content.map((item, itemIndex) => {
              if (item.type === 'paragraph') {
                return <p key={itemIndex}>{item.text}</p>;
              } else if (item.type === 'heading') {
                return <h3 key={itemIndex}>{item.text}</h3>;
              } else if (item.type === 'list') {
                return (
                  <ul key={itemIndex}>
                    {item.items.map((listItem, listIndex) => (
                      <li key={listIndex}>{listItem}</li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}
          </section>
        ))}
      </div>
    </div>
  );
};

export default CapitalGainsTax;

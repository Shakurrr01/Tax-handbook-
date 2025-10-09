import { useState } from 'react';
import { BookOpen, FileText, CreditCard, Calendar, AlertTriangle, CheckCircle, DollarSign, Building, User, Calculator, Clock, TrendingUp, Shield, RefreshCw, Package, Coins, Star } from 'lucide-react';

const Definitions = () => {
  const [favorites, setFavorites] = useState(new Set());

  const definitions = [
    {
      term: "Taxpayer",
      definition: "Any individual, legal entity (e.g., company, organisation or institution) or association of individuals (e.g., cooperative) that is subjected to tax according to the Rwandan tax laws. Each taxpayer must have a TIN.",
      icon: User,
      category: "Core Concepts",
      importance: "high"
    },
    {
      term: "TIN",
      definition: "'TIN' refers to the Taxpayer Identification Number. This is a unique reference number to be used in all interactions with RRA. No taxpayer should ever have more than one TIN for the same business.",
      icon: Building,
      category: "Core Concepts",
      importance: "high"
    },
    {
      term: "Registration",
      definition: "There are two types of 'registration' concerning RRA. Firstly, taxpayers must register their business, or register as an individual, and receive their unique Taxpayer Identification Number (TIN). Secondly, taxpayers must also register for each relevant tax type, as soon as they fulfil the requirements for that tax type.",
      icon: FileText,
      category: "Process Steps",
      importance: "high"
    },
    {
      term: "Declaration",
      definition: "Taxpayers must submit a tax 'declaration' each tax period for each tax type for which they are registered. Declaring is also referred to as 'tax filing'. The tax declaration contains all the information, including annexures and declaration forms, required by RRA to determine the amount of tax due for that tax period.",
      icon: Calculator,
      category: "Process Steps",
      importance: "high"
    },
    {
      term: "Payment",
      definition: "After submitting a tax declaration, the taxpayer must then pay any tax due to the correct RRA account. The RRA reference number received after declaring ensures each payment is to the correct account.",
      icon: CreditCard,
      category: "Process Steps",
      importance: "high"
    },
    {
      term: "Tax period",
      definition: "The 'tax period' refers to the period of time that the declaration refers to, which varies by tax type. The declaration concerns the taxable activities during the tax period. Note that the tax period is often not the same as the deadline or the date at the time of declaration.",
      icon: Calendar,
      category: "Timing & Deadlines",
      importance: "high"
    },
    {
      term: "Deadline",
      definition: "The deadline refers to the date that tax declarations and payments must be submitted by in order to avoid penalties and fines. Taxes can be declared and paid at any time between the end of the tax period and the deadline. This is referred to as the 'filing period'.",
      icon: Clock,
      category: "Timing & Deadlines",
      importance: "high"
    },
    {
      term: "Transaction",
      definition: "A 'transaction' refers to any payment or exchange of goods or services being bought or sold.",
      icon: TrendingUp,
      category: "Business Terms",
      importance: "medium"
    },
    {
      term: "Annexures",
      definition: "During the declaration process, many tax types require additional information to be submitted in 'annexures'. Typically, annexures are spreadsheets, with separate 'tabs' for different aspects, and are completed for every relevant transaction during the tax period.",
      icon: FileText,
      category: "Process Steps",
      importance: "medium"
    },
    {
      term: "Declaration Form",
      definition: "During the declaration process, each tax type also requires the key information to be submitted in a 'declaration form'. This requires the total of all relevant transactions during the tax period.",
      icon: FileText,
      category: "Process Steps",
      importance: "high"
    },
    {
      term: "Turnover",
      definition: "'Turnover' refers to the total value of sales made by a taxpayer in a tax period. This may also be referred to as revenue, business income or total sales. Note that turnover is not the same as profit, as profit takes into account the taxpayer's business costs.",
      icon: TrendingUp,
      category: "Business Terms",
      importance: "medium"
    },
    {
      term: "Compliance",
      definition: "'Compliance' refers to the extent to which taxpayers fulfil all their tax obligations, including registering, declaring accurately and paying taxes on time. Businesses or individuals that are 'non-compliant' may face penalties, fines and other enforcement measures.",
      icon: CheckCircle,
      category: "Legal & Compliance",
      importance: "high"
    },
    {
      term: "Arrears",
      definition: "'Arrears' refers to any amount owed by taxpayers to RRA. This includes any unpaid taxes after the deadline, and unpaid penalties, fines and interests.",
      icon: AlertTriangle,
      category: "Legal & Compliance",
      importance: "medium"
    },
    {
      term: "Refunds",
      definition: "'Refunds' refers to any amount of VAT owed by RRA to taxpayers. These are also referred to as 'tax credits' for other tax types. 'Refunds' can be received by taxpayers in the form of 'cash' while tax credits in the form of 'credit notes' that can be deducted against future taxes, or cash.",
      icon: RefreshCw,
      category: "Financial Terms",
      importance: "medium"
    },
    {
      term: "Consignment",
      definition: "A 'consignment' refers to any group of goods that is declared together when importing or exporting. Typically, this refers to the 'container load' or 'truck load' that is being transported together.",
      icon: Package,
      category: "Trade & Customs",
      importance: "low"
    },
    {
      term: "FRW",
      definition: "'FRW' refers to Rwandan Francs. This is the currency of Rwanda and the currency that all declarations and payments must be made in unless otherwise specified.",
      icon: Coins,
      category: "Financial Terms",
      importance: "medium"
    }
  ];


  const toggleFavorite = (term) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(term)) {
      newFavorites.delete(term);
    } else {
      newFavorites.add(term);
    }
    setFavorites(newFavorites);
  };

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return '#093e61'; // Navy Blue
      case 'medium': return '#eab308'; // RRA Yellow
      case 'low': return '#16a34a'; // RRA Green
      default: return '#6b7280';
    }
  };

  const getImportanceLabel = (importance) => {
    switch (importance) {
      case 'high': return 'Critical';
      case 'medium': return 'Important';
      case 'low': return 'Reference';
      default: return 'Standard';
    }
  };

  return (
    <div className="page-container">
      <div className="professional-header">
        <div className="professional-header-content">
          <div className="professional-title-container">
            <div className="professional-title-icon">
              <BookOpen size={24} />
            </div>
            <div className="professional-title-text">
              <h1 className="professional-main-title">Tax Definitions</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                Comprehensive glossary of essential terms and concepts in Rwandan tax administration
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="definitions-content">


        {/* Definitions Grid */}
        <div className="definitions-grid">
          {definitions.map((item, index) => {
            const IconComponent = item.icon;
            const isFavorite = favorites.has(item.term);

            return (
              <div key={index} className="definition-card">
                <div className="definition-header">
                  <div className="definition-icon">
                    <IconComponent size={20} />
                  </div>
                  <div className="definition-meta">
                    <div className="importance-badge" style={{ backgroundColor: getImportanceColor(item.importance) }}>
                      {getImportanceLabel(item.importance)}
                    </div>
                    <button
                      className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                      onClick={() => toggleFavorite(item.term)}
                      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Star size={14} fill={isFavorite ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                <div className="definition-content">
                  <h3 className="definition-term">{item.term}</h3>
                  <p className="definition-text">{item.definition}</p>
                </div>

                <div className="definition-footer">
                  <span className="category-tag">{item.category}</span>
                </div>
              </div>
            );
          })}
        </div>


        {/* Favorites Section */}
        {favorites.size > 0 && (
          <div className="favorites-section">
            <h2>Your Favorites</h2>
            <div className="minimal-list">
              {Array.from(favorites).map(term => {
                const definition = definitions.find(def => def.term === term);
                if (!definition) return null;
                const IconComponent = definition.icon;

                return (
                  <div key={term} className="favorite-item">
                    <IconComponent size={16} />
                    <span className="favorite-term">{term}</span>
                    <button
                      className="remove-favorite"
                      onClick={() => toggleFavorite(term)}
                      title="Remove from favorites"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Definitions;

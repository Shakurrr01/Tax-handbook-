import { X, Menu, BookOpen, UserPlus, Calculator, Users, Receipt, Package, Building, Truck, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import './LanguageSelector.css';
import './Header.css';

const Header = ({ searchQuery, setSearchQuery }) => {
  const navigate = useNavigate();
  const { currentLanguage } = useLanguage();
  const { t } = useTranslations(currentLanguage);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const menuItems = [
    {
      title: "Introduction",
      icon: <BookOpen size={20} />,
      link: "/introduction",
      dropdown: [
        { title: "Foreword", link: "/foreword" },
        { title: "RRA Info", link: "/rra-info" },
        { title: "Definitions", link: "/definitions" },
        { title: "Acronyms", link: "/acronyms" },
        { title: "Laws & Rulings", link: "/laws-rulings" },
        { title: "Obligations", link: "/obligations" },
        { title: "Audits", link: "/audits" }
      ]
    },
    {
      title: "Registration",
      icon: <UserPlus size={20} />,
      link: "/registration",
      dropdown: [
        { title: "Registration Explanation", link: "/registration-explanation" },
        { title: "Registration Guide", link: "/registration-guide" },
        { title: "Registration Processes", link: "/registration-processes" },
        { title: "LGT Registration", link: "/lgt-registration" }
      ]
    },
    {
      title: "Income Tax",
      icon: <Calculator size={20} />,
      link: "/income-tax",
      dropdown: [
        { title: "Income Tax Explanation", link: "/income-tax-explanation" },
        { title: "Real Regime Details", link: "/real-regime-details" },
        { title: "M-Declaration Flat/Lump/IQP", link: "/m-declaration-flat-lump-iqp" },
        { title: "M-Declaration Motor Vehicle", link: "/m-declaration-motor-vehicle" },
        { title: "Flat Tax Declaration", link: "/flat-tax-declaration" },
        { title: "Lump Sum Declaration", link: "/lump-sum-declaration" },
        { title: "Instalment Payments", link: "/instalment-payments" },
        { title: "PIT/CIT", link: "/pit-cit" }
      ]
    },
    {
      title: "PAYE",
      icon: <Users size={20} />,
      link: "/paye",
      dropdown: [
        { title: "PAYE Explanation", link: "/paye-explanation" },
        { title: "PAYE Declaration", link: "/paye-declaration" }
      ]
    },
    {
      title: "VAT",
      icon: <Receipt size={20} />,
      link: "/vat",
      dropdown: [
        { title: "VAT Explanation", link: "/vat-explanation" },
        { title: "VAT Declaration", link: "/vat-declaration" },
        { title: "VAT Reward", link: "/vat-reward" },

      ]
    },
    {
      title: "Other Taxes",
      icon: <Package size={20} />,
      link: "/other-taxes",
      dropdown: [
        { title: "Excise Duty", link: "/excise-duty" },
        { title: "Withholding Taxes", link: "/withholding-taxes" },
        { title: "Withholding Taxes Explanation", link: "/withholding-taxes-explanation" },
        { title: "Withholding Taxes Declaration", link: "/withholding-taxes-declaration" },
        { title: "Gaming Taxes", link: "/gaming-taxes" },
        { title: "Mining Royalty Explanation", link: "/mining-royalty-explanation" },
        { title: "Mining Royalty Declaration", link: "/mining-royalty-declaration" },
        { title: "Capital Gains Tax", link: "/capital-gains-tax" },
        { title: "Road Maintenance Explanation", link: "/road-maintenance-explanation" },
        { title: "Road Maintenance Declaration", link: "/road-maintenance-declaration" },
        { title: "Tourism Tax Explanation", link: "/tourism-tax-explanation" },
        { title: "Tourism Tax Declaration", link: "/tourism-tax-declaration" },
        { title: "Other Tax Submenu", link: "/other-tax-submenu" }
      ]
    },
    {
      title: "Local Government",
      icon: <Building size={20} />,
      link: "/local-government-taxes",
      dropdown: [
        { title: "Local Government Taxes Explanation", link: "/local-government-taxes-explanation" },
        { title: "Immovable Property Tax", link: "/immovable-property-tax" },
        { title: "Trading License Tax", link: "/trading-license-tax" },
        { title: "Rental Income Tax", link: "/rental-income-tax" },
        { title: "LGT Declaration", link: "/lgt-declaration" },
        { title: "LGT Penalties", link: "/lgt-penalties" }
      ]
    },
    {
      title: "Customs",
      icon: <Truck size={20} />,
      link: "/customs",
      dropdown: [
        { title: "EIS/EBMs", link: "/eis-ebms" },
        { title: "Paying Taxes", link: "/paying-taxes" },
        { title: "Deregistration", link: "/deregistration" }
      ]
    }
  ];

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <button className="menu-toggle" onClick={toggleMenu}>
              <Menu size={20} />
              <span>Menu</span>
            </button>
            <Link to="/" className="logo">
              <div className="logo-content">
                <img
                  src="./images/rra-logo.png"
                  alt="RRA Logo"
                  className="logo-image"
                />
              </div>
            </Link>
          </div>

          <div className="header-center">
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-container">
                <input
                  type="text"
                  placeholder={t('header.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="clear-search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <button type="submit" className="search-button">
                {t('header.searchButton')}
              </button>
            </form>
          </div>

          <div className="header-right">
            <div className="header-actions">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <nav className={`sidebar ${isMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-content">
          {menuItems.map((item, index) => (
            <div key={index} className="sidebar-item">
              {item.dropdown ? (
                <div className="sidebar-dropdown">
                  <button
                    className="sidebar-dropdown-toggle"
                    onClick={() => toggleDropdown(index)}
                  >
                    <span className="sidebar-icon">{item.icon}</span>
                    <span className="sidebar-text">{item.title}</span>
                    <ChevronDown
                      size={16}
                      className={`dropdown-arrow ${activeDropdown === index ? 'dropdown-arrow-open' : ''}`}
                    />
                  </button>
                  <div className={`sidebar-dropdown-menu ${activeDropdown === index ? 'sidebar-dropdown-open' : ''}`}>
                    {item.dropdown.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        to={subItem.link}
                        className="sidebar-dropdown-link"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setActiveDropdown(null);
                        }}
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={item.link}
                  className="sidebar-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-text">{item.title}</span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isMenuOpen && <div className="sidebar-overlay" onClick={() => setIsMenuOpen(false)}></div>}
    </>
  );
};

export default Header;

import React from 'react';
import { Link } from 'react-router-dom';
import {
    Building,
    FileText,
    Home,
    CreditCard,
    Key,
    Calculator,
    AlertTriangle
} from 'lucide-react';

const LocalGovernmentTaxesLanding = () => {
    const lgtItems = [
        {
            title: "Local Government Taxes Explanation",
            description: "Understanding taxes levied by decentralized entities",
            icon: <FileText size={24} />,
            link: "/local-government-taxes-explanation",
            color: "blue"
        },
        {
            title: "Immovable Property Tax",
            description: "Tax on real estate and property ownership",
            icon: <Home size={24} />,
            link: "/immovable-property-tax",
            color: "green"
        },
        {
            title: "Trading License Tax",
            description: "Tax for business trading licenses",
            icon: <CreditCard size={24} />,
            link: "/trading-license-tax",
            color: "purple"
        },
        {
            title: "Rental Income Tax",
            description: "Tax on rental income from properties",
            icon: <Key size={24} />,
            link: "/rental-income-tax",
            color: "orange"
        },
        {
            title: "LGT Declaration",
            description: "How to declare Local Government Taxes",
            icon: <Calculator size={24} />,
            link: "/lgt-declaration",
            color: "red"
        },
        {
            title: "LGT Penalties",
            description: "Penalties for LGT non-compliance",
            icon: <AlertTriangle size={24} />,
            link: "/lgt-penalties",
            color: "teal"
        }
    ];

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <Building size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">Local Government Taxes</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Taxes and fees levied by decentralized entities for local development
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                <section className="content-section">
                    <h2>Local Government Tax Types</h2>
                    <p className="content-paragraph">
                        Learn about taxes and fees collected by RRA on behalf of district authorities.
                        These taxes support local government services and community development.
                    </p>

                    <div className="landing-grid">
                        {lgtItems.map((item, index) => (
                            <Link key={index} to={item.link} className={`landing-card ${item.color}`}>
                                <div className="landing-card-icon">
                                    {item.icon}
                                </div>
                                <div className="landing-card-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                                <div className="landing-card-arrow">
                                    →
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default LocalGovernmentTaxesLanding;

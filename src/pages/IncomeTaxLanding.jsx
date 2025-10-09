import React from 'react';
import { Link } from 'react-router-dom';
import {
    Calculator,
    FileText,
    Building,
    Smartphone,
    Car,
    Receipt,
    CreditCard,
    Users
} from 'lucide-react';

const IncomeTaxLanding = () => {
    const incomeTaxItems = [
        {
            title: "Income Tax Explanation",
            description: "Understanding Personal and Corporate Income Tax",
            icon: <FileText size={24} />,
            link: "/income-tax-explanation",
            color: "blue"
        },
        {
            title: "Real Regime Details",
            description: "Detailed accounting and deductible expenses",
            icon: <Building size={24} />,
            link: "/real-regime-details",
            color: "green"
        },
        {
            title: "M-Declaration Flat/Lump/IQP",
            description: "Mobile declarations for simplified tax regimes",
            icon: <Smartphone size={24} />,
            link: "/m-declaration-flat-lump-iqp",
            color: "purple"
        },
        {
            title: "M-Declaration Motor Vehicle",
            description: "Mobile declaration for motor vehicle tax",
            icon: <Car size={24} />,
            link: "/m-declaration-motor-vehicle",
            color: "orange"
        },
        {
            title: "Flat Tax Declaration",
            description: "Declaration process for flat tax regime",
            icon: <Receipt size={24} />,
            link: "/flat-tax-declaration",
            color: "red"
        },
        {
            title: "Lump Sum Declaration",
            description: "Declaration process for lump sum tax",
            icon: <CreditCard size={24} />,
            link: "/lump-sum-declaration",
            color: "teal"
        },
        {
            title: "Instalment Payments",
            description: "Making tax payments in instalments",
            icon: <Calculator size={24} />,
            link: "/instalment-payments",
            color: "indigo"
        },
        {
            title: "PIT/CIT Information",
            description: "Personal and Corporate Income Tax details",
            icon: <Users size={24} />,
            link: "/pit-cit",
            color: "pink"
        }
    ];

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <Calculator size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">Income Tax (PIT & CIT)</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Personal and Corporate Income Tax - Complete guide to registration, calculation, declaration, and payment
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                <section className="content-section">
                    <h2>Income Tax Topics</h2>
                    <p className="content-paragraph">
                        Explore all aspects of Personal and Corporate Income Tax in Rwanda.
                        Learn about different tax regimes, calculation methods, and declaration processes.
                    </p>

                    <div className="landing-grid">
                        {incomeTaxItems.map((item, index) => (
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

export default IncomeTaxLanding;

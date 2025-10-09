import React from 'react';
import { Link } from 'react-router-dom';
import {
    Truck,
    FileText,
    CreditCard,
    UserX
} from 'lucide-react';

const CustomsLanding = () => {
    const customsItems = [
        {
            title: "EIS/EBMs",
            description: "Electronic Invoicing System and Electronic Billing Machines",
            icon: <FileText size={24} />,
            link: "/eis-ebms",
            color: "blue"
        },
        {
            title: "Paying Taxes",
            description: "Methods and procedures for tax payments",
            icon: <CreditCard size={24} />,
            link: "/paying-taxes",
            color: "green"
        },
        {
            title: "Deregistration",
            description: "Process for deregistering from tax systems",
            icon: <UserX size={24} />,
            link: "/deregistration",
            color: "purple"
        }
    ];

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <Truck size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">Customs</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Customs procedures, electronic systems, and tax administration tools
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                <section className="content-section">
                    <h2>Customs & Administration</h2>
                    <p className="content-paragraph">
                        Explore customs procedures, electronic systems, and administrative tools for tax compliance.
                        Learn about electronic invoicing, payment methods, and deregistration processes.
                    </p>

                    <div className="landing-grid">
                        {customsItems.map((item, index) => (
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

export default CustomsLanding;

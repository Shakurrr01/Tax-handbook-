import React from 'react';
import { Link } from 'react-router-dom';
import {
    Users,
    FileText,
    Calculator
} from 'lucide-react';

const PayeLanding = () => {
    const payeItems = [
        {
            title: "PAYE Explanation",
            description: "Understanding Pay As You Earn tax system and requirements",
            icon: <FileText size={24} />,
            link: "/paye-explanation",
            color: "blue"
        },
        {
            title: "PAYE Declaration",
            description: "Step-by-step guide to declaring and paying PAYE tax",
            icon: <Calculator size={24} />,
            link: "/paye-declaration",
            color: "green"
        }
    ];

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <Users size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">PAYE</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Pay As You Earn - Employee income tax system
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                <section className="content-section">
                    <h2>PAYE Topics</h2>
                    <p className="content-paragraph">
                        Explore the Pay As You Earn (PAYE) tax system for employees in Rwanda.
                        Learn about registration requirements, calculation methods, declaration processes, and compliance obligations.
                    </p>

                    <div className="landing-grid">
                        {payeItems.map((item, index) => (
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

export default PayeLanding;

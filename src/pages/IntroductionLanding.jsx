import React from 'react';
import { Link } from 'react-router-dom';
import {
    BookOpen,
    Info,
    FileText,
    List,
    Scale,
    Shield,
    Search
} from 'lucide-react';

const IntroductionLanding = () => {
    const introductionItems = [
        {
            title: "Introduction Basics",
            description: "Fundamental concepts and overview of the Rwandan tax system",
            icon: <BookOpen size={24} />,
            link: "/introduction-basics",
            color: "blue"
        },
        {
            title: "RRA Information",
            description: "About Rwanda Revenue Authority and its services",
            icon: <Info size={24} />,
            link: "/rra-info",
            color: "green"
        },
        {
            title: "Definitions",
            description: "Comprehensive glossary of tax terms and concepts",
            icon: <FileText size={24} />,
            link: "/definitions",
            color: "purple"
        },
        {
            title: "Acronyms",
            description: "Common abbreviations used in tax administration",
            icon: <List size={24} />,
            link: "/acronyms",
            color: "orange"
        },
        {
            title: "Laws & Rulings",
            description: "Legal framework and official tax rulings",
            icon: <Scale size={24} />,
            link: "/laws-rulings",
            color: "red"
        },
        {
            title: "Obligations",
            description: "Taxpayer responsibilities and compliance requirements",
            icon: <Shield size={24} />,
            link: "/obligations",
            color: "teal"
        },
        {
            title: "Audits",
            description: "Tax audit process and procedures",
            icon: <Search size={24} />,
            link: "/audits",
            color: "indigo"
        }
    ];

    return (
        <div className="page-container">
            <div className="professional-header">
                <div className="professional-header-content">
                    <div className="professional-title-container">
                        <div className="professional-title-icon">
                            <BookOpen size={24} />
                        </div>
                        <div className="professional-title-text">
                            <h1 className="professional-main-title">Introduction</h1>
                            <div className="professional-title-divider"></div>
                            <p className="professional-title-description">
                                Essential information and foundational concepts for understanding Rwanda's tax system
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-content">
                <section className="content-section">
                    <h2>Introduction Topics</h2>
                    <p className="content-paragraph">
                        Explore the fundamental concepts and essential information needed to understand Rwanda's tax system.
                        These resources provide the foundation for effective tax compliance and administration.
                    </p>

                    <div className="landing-grid">
                        {introductionItems.map((item, index) => (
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

export default IntroductionLanding;

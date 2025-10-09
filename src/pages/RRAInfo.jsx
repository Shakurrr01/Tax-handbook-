import { Phone, Mail, MapPin, Globe, Clock, Users, MessageCircle, Instagram, X, Youtube, Facebook } from 'lucide-react';
import TikTokIcon from '../components/TikTokIcon';

const RRAInfo = () => {
  const contactInfo = {
    headquarters: {
      address: "Silver Back Mall, Kicukiro - Sonatube, Kigali, Rwanda",
      phone: "+250 (0) 788 185 500",
      email: "https://ecms.rra.gov.rw/registered_taxpayer",
      website: "https://www.rra.gov.rw/en/contact-us",
      postal: "P. O. Box 3987"
    },
    callCenter: {
      phone: "3004",
      description: "RRA Call Centre for all inquiries"
    }
  };

  const socialMedia = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/rwandarevenue/",
      icon: Instagram
    },
    {
      name: "Twitter/X",
      url: "https://x.com/rrainfo",
      icon: X
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@rwandarevenueauthority6148",
      icon: Youtube
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/RwandaRevenueAuthority",
      icon: Facebook
    },
    {
      name: "WhatsApp",
      url: "https://whatsapp.com/channel/0029Va5vwyEBadmXBapTbw3o",
      icon: MessageCircle
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@rrataxtoks?_t=ZM-8vk7aIeu8XP&_r=1",
      icon: TikTokIcon
    }
  ];

  const domesticTaxCentres = {
    "City of Kigali": [
      { name: "RRA Headquarters", phone: "078818 5516" },
      { name: "Gasabo", phone: "078818 5784" },
      { name: "Kicukiro", phone: "078818 5579" },
      { name: "Nyarugenge", phone: "078818 5515" }
    ],
    "Eastern Province": [
      { name: "Bugesera", phone: "078818 5781" },
      { name: "Gatsibo", phone: "078818 5606" },
      { name: "Kayonza", phone: "078818 5806" },
      { name: "Kirehe", phone: "078818 5805" },
      { name: "Ngoma", phone: "078818 5821" },
      { name: "Nyagatare", phone: "078818 5542" },
      { name: "Rwamagana", phone: "078818 5569" }
    ],
    "Southern Province": [
      { name: "Gisagara", phone: "078818 5815" },
      { name: "Huye", phone: "078818 5604" },
      { name: "Kamonyi", phone: "078818 5810" },
      { name: "Nyamagabe", phone: "078818 5533" },
      { name: "Nyanza", phone: "078818 5536" },
      { name: "Nyaruguru", phone: "078818 5666" },
      { name: "Ruhango", phone: "078818 5535" }
    ],
    "Western Province": [
      { name: "Karongi", phone: "078818 5532" },
      { name: "Ngororero", phone: "078818 5811" },
      { name: "Nyabihu", phone: "078818 5838" },
      { name: "Nyamasheke", phone: "078818 5549" },
      { name: "Rubavu", phone: "078818 5629" },
      { name: "Rusizi", phone: "078818 5537" },
      { name: "Rutsiro", phone: "078818 5813" }
    ],
    "Northern Province": [
      { name: "Burera", phone: "078818 5812" },
      { name: "Gakenke", phone: "078818 5808" },
      { name: "Gicumbi", phone: "078818 5568" },
      { name: "Musanze", phone: "078818 5628" },
      { name: "Rulindo", phone: "078818 5832" }
    ]
  };

  const customsServices = {
    name: "Commissioner for Customs Services Department",
    address: "Doubai Port World (DPW), Kicukiro/Masaka, Kigali, Rwanda",
    postal: "P. O. Box 3987"
  };

  const services = [
    {
      name: "E-Tax System",
      description: "Online tax declaration and payment system",
      url: "https://etax.rra.gov.rw"
    },
    {
      name: "LGT System",
      description: "Local Government Taxes declaration system",
      url: "https://localgov.rra.gov.rw"
    },
    {
      name: "M-Declaration",
      description: "Mobile phone tax declaration service",
      note: "Dial *800# to access"
    },
    {
      name: "RRA Website",
      description: "Official website with comprehensive information",
      url: "https://www.rra.gov.rw"
    },
    {
      name: "About Us",
      description: "RRA profile and organizational structure",
      url: "https://www.rra.gov.rw/en/about-us/rra-profile"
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
              <h1 className="professional-main-title">RRA Information</h1>
              <div className="professional-title-divider"></div>
              <p className="professional-title-description">
                Contact information, organizational structure, and services provided by Rwanda Revenue Authority
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* Overview Section */}
        <section className="content-section">
          <h2>About RRA</h2>
          <div className="info-card">
            <div className="info-icon">
              <Users size={24} />
            </div>
            <div className="info-content">
              <p>
                RRA is "Here For You, To Serve" and is available to be contacted in many ways.
                We are committed to providing excellent service to taxpayers and contributing to Rwanda's development.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="content-section">
          <h2>Contact Information</h2>

          <div className="contact-grid">
            <div className="contact-card primary">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <h3>By Telephone</h3>
              <div className="contact-details">
                <p><strong>RRA Call Centre:</strong> {contactInfo.callCenter.phone}</p>
                <p><strong>RRA Headquarters:</strong> {contactInfo.headquarters.phone}</p>
              </div>
            </div>

            <div className="contact-card accent">
              <div className="contact-icon">
                <Mail size={24} />
              </div>
              <h3>By Email</h3>
              <div className="contact-details">
                <p><a href={contactInfo.headquarters.email} target="_blank" rel="noopener noreferrer">
                  {contactInfo.headquarters.email}
                </a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Globe size={24} />
              </div>
              <h3>RRA Website</h3>
              <div className="contact-details">
                <p><a href={contactInfo.headquarters.website} target="_blank" rel="noopener noreferrer">
                  Contact Us Section
                </a></p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <h3>By Post</h3>
              <div className="contact-details">
                <p><strong>Address:</strong> {contactInfo.headquarters.address}</p>
                <p><strong>P.O. Box:</strong> {contactInfo.headquarters.postal}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Media Section */}
        <section className="content-section">
          <h2>By Social Media</h2>
          <div className="social-grid">
            {socialMedia.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                >
                  <div className="social-icon">
                    <IconComponent size={24} />
                  </div>
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Departments/Divisions Section */}
        <section className="content-section">
          <h2>By Departments/Divisions</h2>
          <div className="info-card">
            <div className="info-content">
              <p>
                The contact details for the Commissioner General, Deputy Commissioner General and Commissioner for Corporate Services
                as well as for each operational or support department/division are listed on the RRA website.
                Visit the <a href="https://www.rra.gov.rw/en/about-us/rra-profile" target="_blank" rel="noopener noreferrer">
                  'About Us' section of the RRA website
                </a>.
              </p>
            </div>
          </div>

          <div className="contact-card">
            <h3>Commissioner for Customs Services Department (CSD)</h3>
            <div className="contact-details">
              <p><strong>{customsServices.name}</strong></p>
              <p><strong>Address:</strong> {customsServices.address}</p>
              <p><strong>P.O. Box:</strong> {customsServices.postal}</p>
            </div>
          </div>
        </section>

        {/* Domestic Tax Centres Section */}
        <section className="content-section">
          <h2>At Domestic Tax Centres</h2>
          <div className="info-card">
            <div className="info-content">
              <p>
                Domestic Tax Centres can be used to register and declare both domestic taxes and local government taxes and fees.
                In addition, domestic tax offices are available to help with a wide range of issues facing taxpayers.
              </p>
              <p>
                There is at least one Domestic Tax Centre in every District. The opening hours of each domestic tax centre is
                09:00 to 17:00 on Monday to Friday, excluding national holidays.
              </p>
            </div>
          </div>

          {Object.entries(domesticTaxCentres).map(([province, centres]) => (
            <div key={province} className="province-section">
              <h3>{province}</h3>
              <div className="centres-grid">
                {centres.map((centre, index) => (
                  <div key={index} className="centre-card">
                    <h4>{centre.name}</h4>
                    <div className="centre-contact">
                      <Phone size={16} />
                      <span>{centre.phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Services Section */}
        <section className="content-section">
          <h2>Digital Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                {service.url ? (
                  <a
                    href={service.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-link"
                  >
                    <Globe size={16} />
                    Access Service
                  </a>
                ) : (
                  <span className="service-note">{service.note}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Border Posts and Dry Ports Section */}
        <section className="content-section">
          <h2>At Border Posts and Dry Ports</h2>
          <div className="info-card">
            <div className="info-content">
              <p>
                RRA Border Posts and Dry Ports can be used for imports, exports and other customs processes.
                The contact details of RRA Border Posts and Dry Ports are listed on page 387.
              </p>
            </div>
          </div>
        </section>

        {/* Local Government Tax Centres Section */}
        <section className="content-section">
          <h2>At Local Government Tax Centres</h2>
          <div className="info-card">
            <div className="info-content">
              <p>
                Local Government Tax Centres can be used to register and declare Local Government Taxes (LGT) and fees.
                The contact details of Local Government Tax Centres are listed on page 334.
              </p>
            </div>
          </div>
        </section>

        {/* Operating Hours Section */}
        <section className="content-section">
          <h2>Operating Hours</h2>
          <div className="hours-grid">
            <div className="hours-card">
              <div className="hours-icon">
                <Clock size={24} />
              </div>
              <h3>Domestic Tax Centres</h3>
              <div className="hours-details">
                <p><strong>Monday - Friday:</strong> 09:00 - 17:00</p>
                <p><strong>Weekends & Holidays:</strong> Closed</p>
              </div>
            </div>

            <div className="hours-card">
              <div className="hours-icon">
                <Globe size={24} />
              </div>
              <h3>Online Services</h3>
              <div className="hours-details">
                <p><strong>E-Tax System:</strong> 24/7</p>
                <p><strong>M-Declaration:</strong> 24/7</p>
                <p><strong>LGT System:</strong> 24/7</p>
              </div>
            </div>
          </div>
        </section>


        {/* Important Notice Section */}
        <section className="content-section">
          <div className="notice-card info">
            <div className="notice-icon">
              <Phone size={24} />
            </div>
            <div className="notice-content">
              <h3>Need Help?</h3>
              <p>
                For any questions about taxes, registration, or RRA services, please contact our
                call center at <strong>3004</strong> (toll-free) or visit any of our domestic tax centres.
                Our staff is ready to assist you with all your tax-related needs.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RRAInfo;

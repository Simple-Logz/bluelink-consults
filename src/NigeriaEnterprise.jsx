import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { zoomBookingUrl } from './siteBooking';
import SocialLinks from './SocialLinks';
import './ng-studio.css';

const banners = [
  {
    id: 'connected-architecture',
    title: 'Technology services',
    description: 'Modernize applications, migrate to the cloud and automate software delivery.',
    image: '/images/data-centre.webp',
    alt: 'A blue-lit aisle of server racks',
    path: '/services',
    action: 'Explore services',
  },
  {
    id: 'featured-guides',
    title: 'Engage. Assess. Transform.',
    description: 'We agree on the priorities, assess your systems and deliver changes your team can run.',
    image: '/images/optical-fiber.webp',
    alt: 'Illuminated strands of optical fiber',
    path: '/solutions/eat-framework',
    action: 'See how we work',
  },
];

export function NigeriaEnterpriseHome() {
  return <main className="ng-enterprise-home">
    <section className="ng-enterprise-hero">
      <div className="ng-container ng-hero-layout">
      <div className="ng-hero-copy">
        <p className="ng-kicker">APPLICATIONS. CLOUD. SOFTWARE DELIVERY.</p>
        <h1>Modernize your applications.<br />Strengthen your business.</h1>
        <p className="ng-hero-intro">Connect your systems, strengthen your cloud infrastructure and deliver software with greater control.</p>
        <p className="ng-hero-detail">From assessment to implementation, we help your team make practical improvements.</p>
        <div className="ng-actions"><a className="ng-btn" href={zoomBookingUrl}>Book a Consultation <ArrowRight size={18} /></a><Link className="ng-btn ng-btn-outline" to="/services">Explore Our Services <ArrowRight size={18} /></Link></div>
      </div>
      <div className="ng-hero-media"><img src="/images/hero-professional.jpg" alt="A smiling professional working at her laptop in a modern office" width="1400" height="933" fetchPriority="high" /></div>
      </div>
    </section>
    <div className="ng-studio">
      <div className="ng-studio-inner">
        {banners.map(banner => (
          <section key={banner.id} id={banner.id} className="ng-studio-banner">
            <img src={banner.image} alt={banner.alt} width="1440" height="480" loading="lazy" />
            <div>
              <h2>{banner.title}</h2>
              <p>{banner.description}</p>
              <Link to={banner.path}>{banner.action} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </section>
        ))}
        <section className="ng-studio-links">
          <h2>Explore BlueLink</h2>
          <nav aria-label="Explore BlueLink">
            <Link to="/solutions/who-we-help">Industries</Link>
            <Link to="/resources/delivery-examples">Sample deliverables</Link>
            <Link to="/contact#consultation">Discuss a project <ArrowRight size={18} aria-hidden="true" /></Link>
          </nav>
        </section>
      </div>
    </div>
  </main>;
}

export function NigeriaEnterpriseFooter() {
  return <footer className="ng-enterprise-footer">
    <div className="ng-container ng-footer-grid">
      <div>
        <Link className="ng-footer-brand" to="/">BlueLink <span>Consults</span></Link>
        <a href="mailto:info@bluelinkconsults.com">info@bluelinkconsults.com</a>
        <a href="tel:+2348068649496">Nigeria: +234 806 864 9496</a>
        <a href="tel:+14014402434">US: +1 401-440-2434</a>
      </div>
      <div>
        <h2>Company</h2>
        <Link to="/about/our-story">Our story</Link>
        <Link to="/services">Services</Link>
        <a href="/BlueLink-Company-Profile.pdf" download>Company profile</a>
      </div>
      <div>
        <h2>Connect</h2>
        <Link to="/contact">Contact us</Link>
        <Link to="/client-login">Client login</Link>
        <SocialLinks follow={false} />
      </div>
    </div>
    <div className="ng-container ng-footer-bottom">
      <span>© {new Date().getFullYear()} BlueLink Consults.</span>
      <div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div>
    </div>
  </footer>;
}

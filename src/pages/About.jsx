import { Link } from "react-router-dom";
import {
  CtaStrip,
  SplitList,
  SplitSection,
  Statement,
} from "../components/Shared.jsx";
export default function About() {
  return (
    <>
      <section className="about-masthead">
        <div className="about-masthead-copy">
          <div className="eyebrow">A1 Electricals · Kampala, Uganda</div>
          <h1>Powering the people who build Uganda.</h1>
          <p>Independent thinking. Trusted global brands. Electrical solutions made accessible to the projects shaping our communities.</p>
          <div className="about-masthead-note"><span>01 / OUR STORY</span><span>Supplying Uganda since 2006</span></div>
        </div>
        <div className="about-masthead-image">
          <img src="/images/a1-storefront.webp" alt="A1 Electricals storefront in Kampala" loading="eager" fetchPriority="high" decoding="async" />
          <span className="about-image-caption">KAMPALA · UGANDA</span>
        </div>
        <div className="about-masthead-mark" aria-hidden="true">A1</div>
      </section>
      <div className="about-facts" aria-label="A1 Electricals at a glance">
        <div><strong>2006</strong><span>Year established</span></div>
        <div><strong>Kampala</strong><span>Our home base</span></div>
        <div><strong>Uganda-wide</strong><span>Where we deliver</span></div>
        <div><strong>Global</strong><span>Partners, local expertise</span></div>
      </div>
      <SplitSection
        media={
          <img
            src="/images/products.jpeg"
            alt="A1 Electricals showroom"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Uganda's Leading Electrical Supplier"
      >
        <p>
          A1 Electricals Ltd is one of Uganda's leading importers, stockists,
          and distributors of high-quality electrical products and solutions.
          Established in 2006 and based in Kampala, we've built a strong
          reputation for supplying genuine electrical products to industrial,
          commercial, residential, infrastructure, and government projects
          throughout Kampala and upcountry in Uganda. We can assist you with:
        </p>
        <SplitList
          items={[
            "Product sourcing",
            "Advice on the right product for your project",
            "Bulk orders for contractors and businesses",
            "Delivery across Kampala and wider Uganda",
            "After sales services",
          ]}
        />
      </SplitSection>

      <SplitSection
        reverse
        media={
          <div
            className="about-image-stage"
            style={{ "--about-image": "url('/images/home_brochure.jpeg')" }}
          >
            <div className="about-image-backdrop" aria-hidden="true" />
            <img
              src="/images/home_brochure.jpeg"
              alt="A1 Electricals stock"
              className="about-fit-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        }
        heading="Our Vision & Mission"
      >
        <p>
          <b>Our Vision:</b> To be the most trusted and preferred electrical
          solutions provider in Uganda by delivering innovative, reliable, and
          sustainable products.
        </p>
        <p>
          <b>Our Mission:</b> To provide world-class electrical products and
          technical solutions that meet international quality standards while
          exceeding customer expectations through professional service,
          competitive pricing, and continuous innovation.
        </p>
        <p>
          With years of industry experience, A1 Electricals Ltd has become a
          trusted partner for electrical contractors, consultants, developers,
          manufacturing industries, utility companies, and retail customers by
          delivering reliable products, competitive pricing, and excellent
          customer service.
        </p>
      </SplitSection>

      <SplitSection
        media={
          <div
            className="about-image-stage"
            style={{ "--about-image": "url('/images/a1-logo.jpeg')" }}
          >
            <div className="about-image-backdrop" aria-hidden="true" />
            <img
              src="/images/a1-logo.jpeg"
              alt="Leading manufacturers"
              className="about-fit-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        }
        heading="Leading Manufacturers"
      >
        <p>
          We only stock products from leading manufacturers like ABB, Siemens
          and VAF Power, so you can be confident they have been manufactured to
          the highest standards.
        </p>
        <p>
          Whatever electrical products you're looking for, our genuine, branded
          stock means quality is never the variable.
        </p>
        <p>
          At A1 Electricals, we take pride in being associated with global leaders. These partnerships enable us to bring world-class solutions and cutting-edge technologies to our market here in Uganda.
        </p>
        <SplitList
          items={[
            "Established and trusted supplier since 2006",
            "Large inventory and ready stock",
            "Genuine products from internationally recognized manufacturers",
            "Experienced sales and technical team",
          ]}
        />
      </SplitSection>

      <SplitSection
        reverse
        media={
          <img
            src="/images/a1-storefront.webp"
            alt="A1 Electricals team"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Our Core Values"
      >
        <p>
          Everything we do at A1 Electricals is guided by a simple set of values
          that shape how we work with customers and suppliers alike:
        </p>
        <SplitList
          items={[
            "Integrity and honesty",
            "Quality without compromise",
            "Customer satisfaction",
            "Innovation and continuous improvement",
            "Professionalism",
            "Teamwork and accountability",
          ]}
        />
      </SplitSection>

      <SplitSection
        reverse
        media={
          <img
            src="/images/banner2.jpeg"
            alt="Industries A1 Electricals serves"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Industries We Serve"
      >
        <p>
          Our products support projects across a wide range of sectors in
          Uganda, including:
        </p>
        <SplitList
          items={[
            "Commercial buildings",
            "Residential developments",
            "Hotels and hospitality",
            "Hospitals and healthcare facilities",
            "Educational institutions",
            "Manufacturing industries",
            "Government projects",
            "Banks and financial institutions",
            "Infrastructure projects",
            "Oil & gas and utility companies",
          ]}
        />
      </SplitSection>

      <section
        style={{
          position: "relative",
          minHeight: 240,
          background: "url(/images/products.jpeg) center/cover no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "60px 24px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 800,
            color: "#fff",
          }}
        >
          <div className="eyebrow" style={{ color: "#fff", opacity: 0.85 }}>
            Our commitment
          </div>
          <h2 style={{ fontSize: 32, marginBottom: 16, color: "#fff" }}>
            Built on Trust, Backed by Quality
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, opacity: 0.95 }}>
            From our Kampala showroom to sites across Uganda, A1 Electricals
            stands behind every product we supply with genuine brands, expert
            advice, and service that keeps customers coming back.
          </p>
        </div>
      </section>

      <section className="tight">
        <div
          className="wrap"
          style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}
        >
          <div className="eyebrow">Quality commitment</div>
          <h2 style={{ marginBottom: 18 }}>
            Quality Is at the Heart of Everything We Do
          </h2>
          <p style={{ fontSize: "15.5px", lineHeight: 1.7 }}>
            We source products from reputable international manufacturers and
            ensure that every product supplied meets recognized safety and
            performance standards. Our commitment is to provide dependable
            solutions that deliver long-term value.
          </p>
        </div>
      </section>

      <SplitSection
        media={
          <img
            src="/images/customer-service.optimized.jpg"
            alt="Why choose A1 Electricals"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Why Choose A1 Electricals Ltd"
      >
        <p>Customers across Uganda choose A1 Electricals because of:</p>
        <SplitList
          items={[
            "Trusted industry experience",
            "Reliable supply chain",
            "Professional customer service",
            "Technical expertise",
            "Wide product portfolio",
            "Competitive pricing",
            "Timely delivery",
            "Long-term business partnerships",
          ]}
        />
      </SplitSection>

      <Statement heading="Our Commitment">
        <p>
          At A1 Electricals Ltd, we believe electricity powers progress. We are
          committed to supporting our customers with quality products, technical
          expertise, and dependable service, helping build safe, efficient, and
          sustainable electrical infrastructure across Uganda.
        </p>
        <Link to="/contact" className="btn-outline-white">
          Contact Us
        </Link>
      </Statement>

      <CtaStrip />
    </>
  );
}

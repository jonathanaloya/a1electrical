import { Link } from "react-router-dom";
import { COMPANY } from "../data/company.js";
import { CtaStrip, SplitSection, SplitList } from "../components/Shared.jsx";

export default function CustomerService() {
  return (
    <>
      <section className="pdhero customer-service-hero">
        <img
          src="/images/customer-service.optimized.jpg"
          alt="Customer Service"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="pdhero-label">Customer Service</div>
      </section>
      <SplitSection
        media={
          <img
            src="/images/a1-storefront.webp"
            alt="A1 Electricals showroom"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Expert Advice"
      >
        <p>
          Our team has years of experience supplying electrical products to
          homes, businesses and contractors country wide. We can assist you
          with:
        </p>
        <SplitList
          items={[
            "Product sourcing",
            "Advice on the right product for your project",
            "Bulk orders for contractors and businesses",
            "Delivery across Kampala and wider Uganda",
          ]}
        />
      </SplitSection>

      <SplitSection
        reverse
        media={
          <img
            src="/images/wires-and-cables.webp"
            alt="A1 Electricals stock"
            loading="lazy"
            decoding="async"
          />
        }
        heading="Fast Delivery"
      >
        <p>
          As suppliers of electrical and lighting products from trusted
          manufacturers, we have a solution for most applications.
        </p>
        <p>
          Our prompt service, genuine products and fair pricing are the reasons
          customers trust A1 Electricals for their electrical supply needs.
        </p>
        <p>
          Make A1 Electricals your go-to solution for all your electrical and
          lighting products.
        </p>
      </SplitSection>

      <SplitSection
        media={
          <img
            src="/images/image.png"
            alt="Moulded case circuit breakers supplied by A1 Electricals"
            loading="lazy"
            decoding="async"
          />
        }
        heading="After-Sales Support"
      >
        <p>
          At A1 Electricals, our service continues after your purchase. We are
          here to help you get the right value and dependable performance from
          the electrical products we supply.
        </p>
        <p>
          Our team can assist with product guidance, technical questions,
          troubleshooting and warranty-related enquiries. When needed, we work
          with our suppliers to help find a practical way forward.
        </p>
        <SplitList
          items={[
            "Product guidance and usage questions",
            "Technical assistance and troubleshooting",
            "Help with warranty-related enquiries",
            "Follow-up support in coordination with our suppliers",
          ]}
        />
        <p>
          We value long-term customer relationships and aim to provide
          responsive, professional support whenever you need us.
        </p>
      </SplitSection>

      <section>
        <div className="wrap">
          <div
            className="specsheet"
            style={{
              background: "var(--paper-2)",
              color: "var(--ink)",
              border: "1px solid var(--line)",
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            <div className="eyebrow" style={{ color: "var(--copper)" }}>
              Get in touch
            </div>
            <div className="spec">
              <span className="k">Sales enquiries</span>
              <span className="v">
                <a
                  href={`mailto:${COMPANY.email}`}
                  style={{ color: "var(--copper)" }}
                >
                  {COMPANY.email}
                </a>
              </span>
            </div>
            <div className="spec">
              <span className="k">Phone</span>
              <span className="v">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  style={{ color: "var(--copper)" }}
                >
                  {COMPANY.phone}
                </a>
              </span>
            </div>
            <div className="spec">
              <span className="k">Hours</span>
              <span className="v">{COMPANY.openingHours}</span>
            </div>
            <div className="spec">
              <span className="k">Response time</span>
              <span className="v">Within 1 working day</span>
            </div>
            <Link
              to="/contact"
              className="btn btn-copper"
              style={{ marginTop: 22, width: "100%", justifyContent: "center" }}
            >
              Contact our team
            </Link>
          </div>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}

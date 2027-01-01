import {
  businessAnalysis,
  experience,
  projects,
  stats,
  technical,
  whatIDo,
} from "./content";
import { SavePdfButton } from "../pdf/SavePdfButton";

const base = import.meta.env.BASE_URL;
const cvHref = `${base}Namad-Mohammed-Portfolio.pdf`;
const photoSrc = `${base}images/profile.jpg`;
const qrSrc = `${base}images/contact-qr.png`;
const pdfName = "Namad-Mohammed-Simple-Portfolio.pdf";

const email = "namadmohammed0@gmail.com";
const phone = "+91 62384 14128";
const address = "Vembayam, Trivandrum, Kerala";

function CvLink({ className }: { className?: string }) {
  return (
    <a
      className={className}
      data-pdf-omit
      href={cvHref}
      download="Namad-Mohammed-Portfolio.pdf"
      target="_blank"
      rel="noreferrer"
    >
      Download CV
    </a>
  );
}

function Bullets({ items, wide }: { items: string[]; wide?: boolean }) {
  return (
    <ul className={wide ? "columns wide" : "columns"}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Entry({
  title,
  date,
  children,
}: {
  title: string;
  date: string;
  children: React.ReactNode;
}) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>{title}</h3>
        <span>{date}</span>
      </div>
      <ul>{children}</ul>
    </article>
  );
}

function Projects({ items }: { items: typeof projects }) {
  return (
    <>
      {items.map(project => {
        const personal = project.no === "07";
        return (
          <Entry
            key={project.no}
            title={`Project ${project.no}: ${project.title}`}
            date={personal ? "Personal project" : "Selected experience"}
          >
            <li>{project.text}</li>
            <li>
              <b>Role:</b>{" "}
              {personal
                ? "Business Analyst / Integration Consultant"
                : "Business Analyst / ERP Integration"}
              {" · "}
              <b>Module:</b> {project.tags.join(" · ")}
            </li>
          </Entry>
        );
      })}
    </>
  );
}

export default function SimplePortfolio() {
  return (
    <main className="pages" id="top">
      <div className="sheet">
        <header className="masthead">
          <div>
            <h1>Namad Mohammed</h1>
            <p className="title">ERP Integration &amp; Business Analyst</p>
            <p className="contact-line details">
              <span>{address}</span>
              <a href="tel:+916238414128">{phone}</a>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <p className="contact-line">
              <a className="link" href="#work">
                Projects
              </a>
              <CvLink className="link" />
              <SavePdfButton omit className="link" filename={pdfName} />
            </p>
          </div>
          <img className="photo" src={photoSrc} alt="Namad Mohammed" />
        </header>

        <section>
          <h2>Summary</h2>
          <p className="lead">
            Business &amp; ERP Solutions — ERP Integration &amp; Business
            Analyst
          </p>
          <p className="muted">
            Status: Available · Role: ERP Integration &amp; Business Analyst
          </p>
          <p>
            Business Analyst with experience across ERP integration, business
            process improvement, automation, reporting, SQL/HANA, APIs, and
            third-party system integration. I work between business requirements
            and technical delivery, translating operational needs into practical
            systems and integration solutions.
          </p>
          <p>
            Connecting business requirements, ERP systems, APIs, data, and
            automation to build practical solutions that reduce manual work and
            improve business processes.
          </p>
          <p className="lead">
            Business need → system solution · Requirements · Mapping · Delivery
          </p>
          <p className="muted">
            Location: Trivandrum, Kerala / Remote · Expertise: ERP · Integration
            · APIs · SQL/HANA · Automation · Experience: 8+ years across
            finance, ERP, and delivery · Building systems · connecting teams ·
            reducing friction · ERP • Business Analysis • Integration
          </p>
        </section>

        <section>
          <h2>Impact</h2>
          <div className="impact">
            {stats.map(stat => (
              <p key={stat.code}>
                <strong>{stat.value}</strong>
                {stat.label}
              </p>
            ))}
          </div>
        </section>

        <section>
          <h2>Skills</h2>
          <h3>What I Do</h3>
          <Bullets items={whatIDo} />
          <h3>Business Analysis</h3>
          <Bullets items={businessAnalysis} />
          <h3>Technical Toolkit</h3>
          <Bullets items={technical} wide />
        </section>
      </div>

      <div className="sheet details-sheet">
        <section>
          <h2>Professional Experience</h2>
          <p className="muted">
            Professional journey · present to past. Each role adds a new layer
            to the system: analysis, integration, leadership, and dependable
            delivery.
          </p>
          {experience.map(item => (
            <Entry
              key={item.title}
              title={`${item.title} | ${item.company}`}
              date={item.year}
            >
              <li>{item.detail}</li>
              <li>
                <b>Skills:</b> {item.skills.join(" · ")}
              </li>
            </Entry>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <Entry
            title="Master's in Business Management | University of Siena, Italy"
            date="October 2016 – December 2019"
          >
            <li>
              Studied international management, corporate valuation, business
              law, strategic management, and financial accounting.
            </li>
          </Entry>
          <Entry
            title="Bachelor of Commerce (B.Com) | Mahatma Gandhi College, Kerala University"
            date="June 2012 – March 2015"
          >
            <li>
              Focused on auditing, management accounting, costing, economics,
              and business law.
            </li>
          </Entry>
        </section>

        <section>
          <h2>Additional Information</h2>
          <ul>
            <li>
              <b>Languages:</b> English · Italian · Hindi · Malayalam
            </li>
            <li>
              <b>Profile:</b> Professional working communication across
              multicultural business and technology teams.
            </li>
          </ul>
        </section>

        <section id="contact" className="contact">
          <div>
            <h2>Contact</h2>
            <p>
              <b>Let&apos;s build better workflows.</b> Reach out to discuss
              ERP, integration, business analysis, automation, or process
              improvement work.
            </p>
            <p className="contact-line details">
              <a href={`mailto:${email}`}>{email}</a>
              <a href="tel:+916238414128">{phone}</a>
              <span>{address}</span>
            </p>
            <div className="actions" data-pdf-omit>
              <a
                className="button"
                href={`mailto:${email}?subject=Portfolio%20Inquiry`}
              >
                Start a conversation
              </a>
              <CvLink className="button outline" />
              <SavePdfButton className="button outline" filename={pdfName} />
            </div>
          </div>
          <figure>
            <img
              src={qrSrc}
              alt="QR code with Namad Mohammed's contact details"
            />
            <figcaption>Scan to save contact</figcaption>
          </figure>
        </section>
      </div>

      <div className="sheet">
        <section>
          <h2 id="work">Selected Projects</h2>
          <p className="muted">
            Selected experience across ERP, manufacturing, portals, reporting,
            integration, automation, and a personal n8n project.
          </p>
          <Projects items={projects} />
        </section>
      </div>
    </main>
  );
}

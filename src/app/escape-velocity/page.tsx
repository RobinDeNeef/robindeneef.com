import { pageMetadata } from "@/lib/metadata-helpers";
import { SITENAME } from "@/lib/constants";

export const metadata = pageMetadata({
  title: `Reaching Escape Velocity (archived) | ${SITENAME}`,
  description:
    "The archived page of Robin De Neef’s indie hacking experiment: a public attempt to reach €10K in revenue with small digital products.",
  path: "/escape-velocity/",
});

// A record of the page as it last stood. The numbers aren't meant to be updated.
const stats = [
  ["Total revenue", "€22.21"],
  ["Monthly recurring revenue", "€0"],
  ["Apps launched", "0"],
];

const missions = [
  {
    name: "1K Challenge",
    description: (
      <>
        I joined <a href="https://aliabdaal.com">Ali Abdaal’s</a> $1K Challenge to create and scale
        digital products to $1,000 in revenue each. This mission focuses on rapid product
        development, market validation, and scaling strategies to reach the first major revenue
        milestone.
      </>
    ),
    products: [
      ["A.S.S.E.T. AI Automation", "For sale", "asset-ai"],
      ["€1 Support Package", "For sale", "support"],
      ["Ecommerce KPI Kit", "Pre-order", "kpi-kit"],
    ],
  },
  {
    name: "RevenueCat Shipathon",
    description: (
      <>
        RevenueCat is organising a mobile app hackathon with $300,000 in prizes. To participate I’m
        building an app based on the 12 week year that will use AI to give you one task a day to
        move the needle towards your goals.
      </>
    ),
    products: [["MoveTheNeedle", "In development", "move-the-needle"]],
  },
];

export default function EscapeVelocity() {
  return (
    <section className="letter-page">
      <h1>Reaching Escape Velocity</h1>
      <p className="lead">My journey to €10K revenue</p>
      <p className="archive-note">
        <strong>This is an archived experiment.</strong> In 2025 I tried indie hacking in public:
        small digital products, with the revenue on this page. I no longer update it, and the
        products below aren’t on offer here. What I’m building today is on{" "}
        <a href="/about/">my about page</a>, and new updates appear in{" "}
        <a href="/blog/">my writing</a>.
      </p>

      <h2>Where it ended</h2>
      <dl className="ev-stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h2>The missions</h2>
      <p>Written at the time, and left as they were.</p>
      {missions.map((mission) => (
        <div key={mission.name}>
          <h3>{mission.name}</h3>
          <p>{mission.description}</p>
          <ul className="ev-products">
            {mission.products.map(([name, status, image]) => (
              <li key={name}>
                <img src={`/images/escape-velocity/${image}.png`} alt="" width="56" height="56" loading="lazy" />
                <span>{name}<small>Then: {status.toLowerCase()}</small></span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

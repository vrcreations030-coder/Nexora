import { ArrowLeft, ArrowUpRight, ShieldCheck, ShoppingBag } from "lucide-react";
import Brand3D from "./components/Brand3D";

type InfoSection = { heading: string; body: string };
type InfoRecord = { title: string; intro: string; sections: InfoSection[] };

const pages: Record<string, InfoRecord> = {
  about: {
    title: "A smarter way to discover what to buy.",
    intro: "NEXORA is a shopping discovery and affiliate platform by BASARI. We bring product discovery, retailer comparisons and deal research together across technology, fashion, beauty and everyday essentials.",
    sections: [
      { heading: "Discover across categories", body: "Explore smartphones, laptops, audio, fashion, footwear, beauty, home and lifestyle products in one place. Our seasonal collections help surface relevant shopping ideas." },
      { heading: "Compare with clarity", body: "We aim to show source-backed product information and retailer offers. Prices, availability, specifications and seller terms can change, so always confirm the final details with the retailer before ordering." },
      { heading: "How NEXORA works", body: "NEXORA is a discovery and referral platform, not the seller. When you follow a retailer or affiliate link, you leave NEXORA and complete any purchase on that retailer's website." },
      { heading: "Built by BASARI", body: "NEXORA is a BASARI initiative. Village Post Basari, District Chhatarpur, Madhya Pradesh 471105, India." }
    ]
  },
  contact: {
    title: "We're listening.",
    intro: "For product corrections, business enquiries, affiliate partnerships or general support, use the official contact channel published by the NEXORA team. We do not display unverified email addresses or phone numbers.",
    sections: [
      { heading: "Product and price corrections", body: "Please include the product name, retailer page URL and the exact detail that needs review. Source links help us investigate corrections more accurately." },
      { heading: "Business and affiliate partnerships", body: "Partnership proposals should include the company name, official website, product categories and a clear description of the proposed collaboration." },
      { heading: "Company", body: "NEXORA by BASARI · Village Post Basari, District Chhatarpur, Madhya Pradesh 471105, India." }
    ]
  },
  privacy: {
    title: "Privacy policy",
    intro: "This policy describes the privacy principles for the NEXORA shopping discovery website. It must be kept aligned with the analytics, cookies and integrations actually enabled on the live service.",
    sections: [
      { heading: "Browsing and information", body: "Public product discovery should be available without mandatory account creation. Technical information may be processed to deliver the website, maintain security, prevent abuse and diagnose service problems." },
      { heading: "Analytics and cookies", body: "If analytics, advertising cookies or other tracking technologies are enabled, the live policy and consent experience must identify the services, purposes and available controls before those services are activated." },
      { heading: "Affiliate and retailer links", body: "Retailer and affiliate links may contain referral identifiers. When you leave NEXORA, the retailer's privacy policy and terms govern its website and transaction." },
      { heading: "Alerts and consent", body: "WhatsApp or other marketing alerts must be optional and strictly opt-in. The purpose and frequency must be disclosed at sign-up, and users must be able to unsubscribe using the stated STOP method." },
      { heading: "Your choices", body: "You can browse without registering. If optional accounts, saved lists or alerts are introduced, their collection, retention and deletion controls must be documented before activation." },
      { heading: "Policy updates", body: "This page should be updated whenever the site's data practices or third-party services materially change." }
    ]
  },
  terms: {
    title: "Terms of use",
    intro: "These terms explain the role of NEXORA as a product discovery and affiliate referral service.",
    sections: [
      { heading: "Discovery service only", body: "NEXORA does not sell, stock, package, ship or fulfil listed products. The retailer is responsible for product supply, payment, delivery, warranties, cancellations, returns and customer service." },
      { heading: "Retailer information", body: "Prices, stock, discounts, product specifications and offers can change without notice. Confirm the final price, seller identity, delivery terms and product details on the retailer's website before purchasing." },
      { heading: "Affiliate relationships", body: "Some outbound links may be affiliate links. NEXORA may receive a commission on qualifying purchases, at no additional cost to the shopper. Commercial placements must be labelled." },
      { heading: "Acceptable use", body: "Do not attempt unauthorised access, interfere with the service, misuse forms or systems, or use the platform in a way that violates applicable law." },
      { heading: "Changes", body: "These terms may be updated as the platform and its features evolve. Continued use after an update means you should review the current version." }
    ]
  },
  affiliate: {
    title: "Affiliate disclosure",
    intro: "Transparency matters. NEXORA may earn a commission when you follow an affiliate link and make a qualifying purchase, at no additional cost to you.",
    sections: [
      { heading: "How affiliate links work", body: "Some retailer links contain tracking identifiers. If you make a qualifying purchase, the retailer or affiliate network may pay NEXORA a commission." },
      { heading: "No extra cost to you", body: "An affiliate commission does not increase the price you pay. The final price and terms are set by the retailer." },
      { heading: "Sponsored placements", body: "Paid placements and sponsored content must be identified separately and must not be presented as independent verification or an objective ranking." },
      { heading: "Your choice", body: "You are free to compare retailers and purchase wherever you prefer. Check the final price, seller, delivery and return terms on the retailer's website." }
    ]
  },
  disclaimer: {
    title: "Shopping disclaimer",
    intro: "NEXORA helps shoppers discover products and compare retailer information. It is not the seller or merchant of record.",
    sections: [
      { heading: "No checkout on NEXORA", body: "When you select a retailer offer, you leave NEXORA and visit an external website. The retailer is responsible for the transaction, fulfilment, payment, delivery, warranty, returns and support." },
      { heading: "Price and availability", body: "Prices and stock may change at any time. A displayed price is not a guarantee that the retailer will honour it. Confirm the final payable amount, shipping fees and seller details before ordering." },
      { heading: "Verification labels", body: "A verified label refers to a source check recorded for a listing. It is not a guarantee of future availability, product suitability or retailer performance." },
      { heading: "Product information", body: "Product descriptions and specifications should be checked against the manufacturer's or retailer's current information before purchase." }
    ]
  },
  "help-center": {
    title: "How can we help?",
    intro: "NEXORA helps you discover products, compare retailer information and follow offers. Purchases and order support remain with the retailer.",
    sections: [
      { heading: "Finding products", body: "Use the search bar or browse the department navigation. Search results depend on the verified catalogue sources currently connected to NEXORA." },
      { heading: "Understanding a deal", body: "Open the retailer or source link to confirm the current price, seller, stock, delivery fee and offer conditions. A price can change after it was checked." },
      { heading: "Orders, payments and returns", body: "NEXORA does not process orders or payments. Contact the retailer shown on your order confirmation for delivery, cancellation, refund, warranty or return support." },
      { heading: "Report an incorrect listing", body: "Send the product name, retailer URL and a short explanation through the official NEXORA contact channel." }
    ]
  },
  faq: {
    title: "Frequently asked questions",
    intro: "Quick answers about discovering products and offers with NEXORA.",
    sections: [
      { heading: "Does NEXORA sell products?", body: "No. NEXORA is a product discovery and affiliate referral platform. Purchases are completed on the retailer's website." },
      { heading: "Are prices guaranteed?", body: "No. Retailer prices and stock can change. Always confirm the final price and terms with the retailer before ordering." },
      { heading: "Does NEXORA charge shoppers?", body: "Browsing NEXORA is intended to be free. Some outbound links may earn NEXORA an affiliate commission if you make a qualifying purchase." },
      { heading: "Do I need an account?", body: "Public browsing does not require an account. Optional account features, if introduced, will be explained before activation." },
      { heading: "How do I get deal alerts?", body: "Alerts will be optional and require explicit opt-in. No unsolicited WhatsApp messages should be sent. Consent details and unsubscribe instructions must be shown when the feature is enabled." },
      { heading: "Who handles delivery and returns?", body: "The retailer handles delivery, cancellations, returns, refunds and warranty support. Check that retailer's policies before you buy." }
    ]
  },
  "delivery-returns": {
    title: "Delivery, cancellations & returns",
    intro: "NEXORA is not a seller and does not handle fulfilment. Delivery and return rules are set by each retailer and can differ by product, seller and location.",
    sections: [
      { heading: "Before you order", body: "Review the retailer's delivery estimate, shipping fees, seller identity, return window, cancellation conditions and warranty details on the checkout page." },
      { heading: "Track a delivery", body: "Use the order tracking link or support channel provided by the retailer in its order confirmation. NEXORA cannot access or change retailer orders." },
      { heading: "Cancel, return or request a refund", body: "Contact the retailer or marketplace where you placed the order. Its return eligibility, pickup, refund timing and cancellation rules apply." },
      { heading: "Need help with a listing?", body: "If information on a NEXORA listing appears incorrect, share the listing and retailer URL through the official NEXORA contact channel." }
    ]
  },
  "launch-tracker": {
    title: "Launch watch",
    intro: "A dedicated place for upcoming smartphone and laptop launches, with clear separation between official announcements, expected information and unconfirmed reports.",
    sections: [
      { heading: "What belongs here", body: "Launch entries should include a source, announcement date, expected or official launch date, price status, key specifications and availability status where those details can be verified." },
      { heading: "Official vs expected", body: "Manufacturer-confirmed details should be labelled official. Estimates and reports must be labelled expected or unconfirmed and linked to their source. Rumours must never be presented as confirmed facts." },
      { heading: "Current data status", body: "The launch tracker is a planned discovery destination. No live launch feed is claimed until a verified source connection is configured." }
    ]
  },
  sitemap: {
    title: "Explore NEXORA",
    intro: "Use these links to find the main shopping and information areas of the NEXORA website.",
    sections: [
      { heading: "Shopping", body: "Home · Today's Deals · Departments · Compare Prices · Price Tracker · Launch Watch." },
      { heading: "Company and support", body: "About NEXORA · Contact · Help Centre · Frequently Asked Questions · Delivery & Returns Guide." },
      { heading: "Policies", body: "Privacy Policy · Terms of Use · Affiliate Disclosure · Shopping Disclaimer." },
      { heading: "Company identity", body: "NEXORA by BASARI · Village Post Basari, District Chhatarpur, Madhya Pradesh 471105, India." }
    ]
  }
};

const pageLinks = [
  ["/", "Home"], ["/about", "About NEXORA"], ["/contact", "Contact"],
  ["/help-center", "Help Centre"], ["/faq", "FAQ"], ["/delivery-returns", "Delivery & returns"],
  ["/launch-tracker", "Launch Watch"], ["/affiliate-disclosure", "Affiliate disclosure"],
  ["/shopping-disclaimer", "Shopping disclaimer"], ["/privacy-policy", "Privacy policy"],
  ["/terms-of-use", "Terms of use"], ["/sitemap", "Sitemap"]
];

export default function InfoPage() {
  const slug = window.location.pathname.split("/").filter(Boolean).join("/") || "about";
  const key = slug === "privacy-policy" ? "privacy" : slug === "terms-of-use" ? "terms" : slug === "affiliate-disclosure" ? "affiliate" : slug === "shopping-disclaimer" ? "disclaimer" : slug;
  const page = pages[key];
  const notFound = !page;
  const content = page ?? {
    title: "This page is taking a different route.",
    intro: "We couldn't find the page you were looking for. Head back to NEXORA and continue exploring.",
    sections: [{ heading: "Back to shopping", body: "Browse departments, discover offers and compare retailer information from the NEXORA homepage." }]
  };
  return <main className="info-page"><header className="info-top"><a href="/" className="info-brand"><Brand3D size={44}/><b>NEXORA <small>BY BASARI</small></b></a><a href="/" className="info-back"><ArrowLeft size={15}/> Back to shopping</a></header><article className="info-content"><span className="info-kicker"><ShieldCheck size={15}/> NEXORA / BASARI</span><h1>{content.title}</h1><p className="info-intro">{content.intro}</p>{content.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}{key === "sitemap" && <div className="sitemapLinks">{pageLinks.map(([href,label])=><a href={href} key={href}>{label}<ArrowUpRight size={13}/></a>)}</div>}<a className="info-home" href="/">{notFound ? "Return to NEXORA" : "Explore NEXORA"} <ArrowUpRight size={15}/></a></article><footer className="info-footer"><div><Brand3D size={34} compact/><span>© 2026 NEXORA BY BASARI · VILLAGE POST BASARI, DISTRICT CHHATARPUR, MADHYA PRADESH 471105, INDIA</span></div><nav>{pageLinks.slice(1,7).map(([href,label])=><a href={href} key={href}>{label}</a>)}</nav></footer></main>;
}
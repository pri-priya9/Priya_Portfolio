import { contactArt } from "@/content/contact-art";
import { journeyArt } from "@/content/journey-art";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { ClayIcon } from "@/components/clay/icons";

export function ContactPortrait({ kind }: { kind: "welcome" | "phone" }) {
  return <div className={`contact-portrait contact-portrait-${kind}`} aria-hidden="true"><div className="contact-portrait-inner contact-idle">
    <PortfolioImage src={contactArt[kind]} alt="" sizes="(max-width: 899px) 200px, (max-width: 1199px) 180px, 250px" className="contact-art-image" />
  </div></div>;
}

export function ContactDecor() {
  return <><div className="contact-atmosphere" aria-hidden="true">
    {["left", "right", "bottom-left", "bottom-right"].map(position => <div key={position} className={`contact-cloud contact-cloud-${position}`}><div className="contact-cloud-inner contact-idle"><PortfolioImage src={journeyArt.cloud} alt="" sizes="(max-width: 639px) 100px, 160px" className="contact-art-image" /></div></div>)}
    <div className="contact-paper-plane"><svg className="contact-plane-trail contact-idle" viewBox="0 0 120 150" fill="none"><path d="M3 142c55 4 88-50 52-39-40 13-9 62 32 20l20-26" stroke="#b88be5" strokeWidth="2.5" strokeDasharray="6 8" strokeLinecap="round" /></svg><svg className="contact-plane-shape contact-idle" viewBox="0 0 110 95" fill="none"><defs><linearGradient id="contact-plane-main" x2="1" y2="1"><stop stopColor="#fff3b0" /><stop offset=".45" stopColor="#ffd75e" /><stop offset="1" stopColor="#f2b735" /></linearGradient></defs><path d="m8 35 94-27-26 78-26-28-18 17-7-30Z" fill="url(#contact-plane-main)" stroke="#fff8cf" strokeWidth="2" strokeLinejoin="round" /><path d="M8 35 102 8 25 45m7 30 18-17 52-50" stroke="#fff7c6" strokeWidth="2.5" strokeLinejoin="round" /><path d="m25 45 7 30 10-27 60-40Z" fill="#eab33e" /><path d="m50 58 26 28 26-78Z" fill="#ffe392" /><path d="M50 58 102 8" stroke="#fff8d7" strokeWidth="2" /></svg></div>
    <span className="contact-heart contact-heart-one contact-idle"><ClayIcon name="heart" size={32} /></span>
    <span className="contact-heart contact-heart-two contact-idle"><ClayIcon name="heart" size={23} /></span>
    <span className="contact-heart-bubble contact-idle"><ClayIcon name="heart" size={42} /></span>
    <span className="contact-star contact-star-one contact-idle"><ClayIcon name="star" size={34} /></span>
    <span className="contact-star contact-star-two contact-idle"><ClayIcon name="star" size={26} /></span>
  </div><div className="contact-corner-art" aria-hidden="true">
    <span className="contact-plant"><span className="contact-plant-inner contact-idle"><PortfolioImage src={contactArt.plant} alt="" sizes="(max-width: 639px) 80px, 150px" className="contact-art-image" /></span></span>
    <span className="contact-cat"><span className="contact-cat-inner contact-idle"><PortfolioImage src={contactArt.cat} alt="" sizes="(max-width: 639px) 100px, 150px" className="contact-art-image" /></span><i className="contact-sleep-z contact-idle">z</i><i className="contact-sleep-z contact-sleep-z-two contact-idle">z</i></span>
  </div></>;
}

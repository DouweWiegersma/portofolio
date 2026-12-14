import { profile, socials } from "../data/site.js";
import { SocialList } from "../components/SocialList.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export function Contact() {
  usePageTitle("Contact");

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="kicker">{profile.place}</p>
        <h1>Contact</h1>
        <p className="lede">Mail of bel.</p>
      </header>

      <dl className="contact-facts">
        <div>
          <dt>Plaats</dt>
          <dd>{profile.place}</dd>
        </div>
        <div>
          <dt>Telefoon</dt>
          <dd>
            <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </dd>
        </div>
      </dl>
      <SocialList socials={socials} />
    </div>
  );
}

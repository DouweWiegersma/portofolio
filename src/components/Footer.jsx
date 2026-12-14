import { profile, socials } from "../data/site.js";
import { SocialList } from "./SocialList.jsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p className="footer-name">{profile.name}</p>
        <div className="footer-contact">
          <p>{profile.place}</p>
          <p>
            <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <SocialList socials={socials} />
      </div>
    </footer>
  );
}

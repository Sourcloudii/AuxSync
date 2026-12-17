import "./Footer.css";
import { GiphyAttribution } from "../../shared/GiphyAttribution/GiphyAttribution";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <small className="footer__text">
        © {YEAR} AuxSync. All rights reserved.
        <span aria-hidden="true"></span>
        <GiphyAttribution className="footer__giphy" />
      </small>
    </footer>
  );
}

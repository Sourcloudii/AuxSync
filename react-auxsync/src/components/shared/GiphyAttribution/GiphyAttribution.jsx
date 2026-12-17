import "./GiphyAttribution.css";
import giphyLogo from "../../../images/giphy-logo.png";

export function GiphyAttribution({ className = "" }) {
  return (
    <a
      className={`giphy-attribution ${className}`}
      href="https://giphy.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        className="giphy-attribution__logo"
        src={giphyLogo}
        alt="Powered by GIPHY"
      />
    </a>
  );
}

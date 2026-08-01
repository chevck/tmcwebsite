import { IconUser } from "../../components/icons.jsx";
import RevealV3 from "./RevealV3.jsx";
import "./HostV3.css";

// Swap HOST_PHOTO with an imported image (e.g. from src/assets/) once a
// real photo is ready — the frame falls back to the silhouette placeholder
// automatically whenever it's left null, same pattern as MentorsV3.
const HOST_PHOTO = null;
const HOST_NAME = "Excellence Oyeniran";
const HOST_ROLE = "Host & Convener";
const HOST_BIO =
  "The one holding the mic and the room together on the day — introducing every voice, keeping the ground steady between sessions, and making sure you leave with more than you came with.";

export default function HostV3() {
  return (
    <section id="host" className="v3-section v3-host">
      <div className="v3-container">
        <RevealV3 as="div" className="v3-bezel v3-host-card">
          <div className="v3-bezel-core v3-host-card-core">
            <div className="v3-host-photo-frame">
              {HOST_PHOTO ? (
                <img src={HOST_PHOTO} alt={HOST_NAME} className="v3-host-photo" />
              ) : (
                <IconUser className="v3-host-photo-placeholder" />
              )}
            </div>

            <div className="v3-host-copy">
              <p className="v3-eyebrow">
                <span className="v3-eyebrow-dot" />
                Meet Your Host
              </p>
              <h2>{HOST_NAME}</h2>
              <span className="v3-host-role">{HOST_ROLE}</span>
              <p className="v3-host-bio">{HOST_BIO}</p>
            </div>
          </div>
        </RevealV3>
      </div>
    </section>
  );
}

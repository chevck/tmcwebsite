import { IconUser } from "../../components/icons.jsx";
import RevealV3 from "./RevealV3.jsx";
import hostPhoto from "../../assets/host/host-photo.jpg";
import "./HostV3.css";

// Frame falls back to the silhouette placeholder automatically whenever
// HOST_PHOTO is left null, same pattern as MentorsV3.
const HOST_PHOTO = hostPhoto;
const HOST_NAME = "Excellence Oyeniran";
const HOST_ROLE = "Host & Convener";
const HOST_BIO =
  "What I care about most is contributing to helping people become the best version of themselves. When a man rises into who he's meant to be, everything around him holds. That's why I'm hosting this — to help men stand, and stand as godly men.";

export default function HostV3() {
  return (
    <section id='host' className='v3-section v3-host'>
      <div className='v3-container'>
        <RevealV3 as='div' className='v3-bezel v3-host-card'>
          <div className='v3-bezel-core v3-host-card-core'>
            <div className='v3-host-photo-frame'>
              {HOST_PHOTO ? (
                <img
                  src={HOST_PHOTO}
                  alt={HOST_NAME}
                  className='v3-host-photo'
                />
              ) : (
                <IconUser className='v3-host-photo-placeholder' />
              )}
            </div>

            <div className='v3-host-copy'>
              <p className='v3-eyebrow'>
                <span className='v3-eyebrow-dot' />
                Meet Your Host
              </p>
              <h2>{HOST_NAME}</h2>
              <span className='v3-host-role'>{HOST_ROLE}</span>
              <p className='v3-host-bio'>{HOST_BIO}</p>
            </div>
          </div>
        </RevealV3>
      </div>
    </section>
  );
}

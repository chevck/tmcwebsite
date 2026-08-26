import RevealV3 from "./RevealV3.jsx";
import speakerRelationshipPhoto from "../../assets/speaker-relationship.png";
import hostAvatar from "../../assets/host/host-avatar.jpg";
import gritDriveAvatar from "../../assets/mentors/grit-drive-avatar.jpg";
import identityAvatar from "../../assets/mentors/identity-avatar.jpg";
import visionAvatar from "../../assets/mentors/vision-avatar.jpg";
import faithAvatar from "../../assets/mentors/faith-avatar.jpg";
import "./MentorsV3.css";

// Drop a mentor's photo in src/assets/mentors/, import it here, and set it
// as that mentor's `photo` below — cards fall back to the glowing initials
// ring automatically when `photo` is left unset.
//
// Unveiling: mentors are revealed one at a time in the run-up to the event.
// `revealed: false` keeps the card in place (same stack, same layout) but
// blurs the photo/name/topic and shows a "Revealing Soon" veil instead —
// flip it to `true` per mentor as each one is ready to be announced.
const MENTORS = [
  {
    name: "Olatunde Fafolahan",
    topic: "Faith",
    tone: "amber",
    tilt: -2.5,
    photo: faithAvatar,
    revealed: true,
    justRevealed: true,
  },
  {
    name: "Ifeoluwa Ogunsanya",
    topic: "Vision",
    tone: "emerald",
    tilt: 2,
    photo: visionAvatar,
    revealed: true,
  },
  {
    name: "Emmanuel Omiwole",
    topic: "Grit / Drive",
    tone: "emerald",
    tilt: -2,
    photo: gritDriveAvatar,
    revealed: true,
  },
  {
    name: "David Ohi",
    topic: "Identity / Purpose",
    tone: "emerald",
    tilt: -1.5,
    photo: identityAvatar,
    revealed: true,
  },
  {
    name: "Enioluwa Odunjo",
    topic: "Relationships",
    tone: "amber",
    tilt: 2.5,
    photo: speakerRelationshipPhoto,
    revealed: true,
  },
  {
    name: "Excellence Oyeniran",
    topic: "Values",
    tone: "amber",
    tilt: 1.5,
    photo: hostAvatar,
    revealed: true,
  },
];

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function MentorsV3() {
  return (
    <section id='mentors' className='v3-section v3-mentors'>
      <div className='v3-container'>
        <RevealV3 as='div' className='v3-section-head'>
          <p className='v3-eyebrow'>
            <span className='v3-eyebrow-dot' />
            Your Mentors For The Day
          </p>
          <h2>Men who&rsquo;ve stood on this ground before.</h2>
          <p>
            Six mentors sharing the road they took from dry ground to rooted
            growth, one theme each.
          </p>
        </RevealV3>

        <div className='v3-mentors-grid'>
          {MENTORS.map((mentor, index) => (
            <RevealV3
              as='div'
              className={[
                "v3-bezel",
                "v3-mentor-card",
                !mentor.revealed && "v3-mentor-card-veiled",
                mentor.justRevealed &&
                  `v3-mentor-card-new v3-mentor-card-new-${mentor.tone}`,
              ]
                .filter(Boolean)
                .join(" ")}
              key={mentor.name}
              delay={(index % 3) * 90}
              style={{ rotate: mentor.tilt }}
              whileHover={{ rotate: 0, y: -6 }}
            >
              {mentor.justRevealed && (
                <span className='v3-mentor-card-new-badge'>Just Revealed</span>
              )}
              <div className='v3-bezel-core v3-mentor-card-core'>
                <div
                  className='v3-mentor-card-identity'
                  aria-hidden={mentor.revealed ? undefined : true}
                >
                  <div
                    className={`v3-mentor-ring v3-mentor-ring-${mentor.tone}`}
                  >
                    {mentor.photo ? (
                      <img
                        src={mentor.photo}
                        alt={mentor.name}
                        className='v3-mentor-photo'
                      />
                    ) : (
                      <span>{initials(mentor.name)}</span>
                    )}
                  </div>
                  <p className='v3-mentor-eyebrow'>Mentor</p>
                  <h3>{mentor.name}</h3>
                  <span className='v3-mentor-topic'>{mentor.topic}</span>
                </div>

                {!mentor.revealed && (
                  <div className='v3-mentor-veil'>
                    <span className='v3-mentor-veil-badge'>Revealing Soon</span>
                    <span className='v3-sr-only'>
                      A mentor still to be announced.
                    </span>
                  </div>
                )}
              </div>
            </RevealV3>
          ))}
        </div>
      </div>
    </section>
  );
}

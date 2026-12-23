import "./BearCatch.css";

const MAX_GROWTH_STEPS = 20;
const FISH_TONES = 4;

const getBearLabel = (completedTasks) => {
  if (completedTasks === 0) return "Little cub";
  if (completedTasks < 3) return "First catch";
  if (completedTasks < 6) return "Growing cub";
  if (completedTasks < 10) return "Proud bear";
  return "Big happy bear";
};

const BearIllustration = ({ hasFish }) => (
  <svg
    className="bear-figure__svg"
    viewBox="0 0 320 340"
    role="presentation"
    aria-hidden="true"
    focusable="false"
  >
    <ellipse
      className="bear-shadow"
      cx="160"
      cy="320"
      rx="96"
      ry="13"
      fill="var(--bear-line)"
      opacity="0.16"
    />

    <g className="bear-body-group">
      {/* Body */}
      <ellipse
        cx="160"
        cy="230"
        rx="88"
        ry="80"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="6"
      />
      <ellipse
        cx="160"
        cy="242"
        rx="54"
        ry="54"
        fill="var(--bear-belly)"
        stroke="var(--bear-line)"
        strokeWidth="4"
      />

      {/* Feet */}
      <ellipse
        cx="115"
        cy="294"
        rx="34"
        ry="19"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />
      <ellipse cx="109" cy="294" rx="18" ry="9" fill="var(--bear-belly)" />
      <circle cx="98" cy="286" r="3.2" fill="var(--bear-line)" opacity="0.7" />
      <circle cx="107" cy="282" r="3.2" fill="var(--bear-line)" opacity="0.7" />
      <circle cx="116" cy="286" r="3.2" fill="var(--bear-line)" opacity="0.7" />

      <ellipse
        cx="205"
        cy="294"
        rx="34"
        ry="19"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />
      <ellipse cx="211" cy="294" rx="18" ry="9" fill="var(--bear-belly)" />
      <circle cx="204" cy="286" r="3.2" fill="var(--bear-line)" opacity="0.7" />
      <circle cx="213" cy="282" r="3.2" fill="var(--bear-line)" opacity="0.7" />
      <circle cx="222" cy="286" r="3.2" fill="var(--bear-line)" opacity="0.7" />

      {/* Arms */}
      <ellipse
        cx="89"
        cy="218"
        rx="25"
        ry="42"
        transform="rotate(30 89 218)"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />
      <ellipse
        cx="231"
        cy="218"
        rx="25"
        ry="42"
        transform="rotate(-30 231 218)"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />

      {/* Fish tucked into the bear's paws */}
      {hasFish && (
        <g className="bear-fish">
          <path
            className="bear-fish__tail"
            d="M198 236 L231 211 L225 236 L231 261 Z"
            fill="var(--clay-strong)"
            stroke="var(--bear-line)"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M143 222 Q160 199 181 221 Z"
            fill="var(--butter)"
            stroke="var(--bear-line)"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <ellipse
            cx="162"
            cy="236"
            rx="44"
            ry="23"
            fill="var(--clay)"
            stroke="var(--bear-line)"
            strokeWidth="5"
          />
          <path
            d="M130 245 Q160 254 192 243"
            fill="none"
            stroke="var(--clay-soft)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M149 226 Q155 236 149 245"
            fill="none"
            stroke="var(--bear-line)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle cx="139" cy="231" r="4.5" fill="var(--bear-line)" />
          <circle cx="137.5" cy="229.5" r="1.5" fill="var(--bear-muzzle)" />
          <path
            d="M127 239 Q132 243 137 240"
            fill="none"
            stroke="var(--bear-line)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Paws */}
      <ellipse
        cx="121"
        cy="245"
        rx="20"
        ry="17"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />
      <ellipse cx="121" cy="248" rx="8" ry="5" fill="var(--bear-belly)" />
      <ellipse
        cx="199"
        cy="245"
        rx="20"
        ry="17"
        fill="var(--bear-fur)"
        stroke="var(--bear-line)"
        strokeWidth="5"
      />
      <ellipse cx="199" cy="248" rx="8" ry="5" fill="var(--bear-belly)" />
    </g>

    <g className="bear-head-group">
      {/* Ears */}
      <g className="bear-ear bear-ear--left">
        <circle
          cx="98"
          cy="76"
          r="28"
          fill="var(--bear-fur)"
          stroke="var(--bear-line)"
          strokeWidth="5"
        />
        <circle cx="98" cy="76" r="14" fill="var(--bear-ear)" />
      </g>
      <g className="bear-ear bear-ear--right">
        <circle
          cx="222"
          cy="76"
          r="28"
          fill="var(--bear-fur)"
          stroke="var(--bear-line)"
          strokeWidth="5"
        />
        <circle cx="222" cy="76" r="14" fill="var(--bear-ear)" />
      </g>

      {/* Head */}
      <circle
        cx="160"
        cy="116"
        r="68"
        fill="var(--bear-fur-light)"
        stroke="var(--bear-line)"
        strokeWidth="6"
      />
      <circle cx="112" cy="137" r="11" fill="var(--bear-cheek)" opacity="0.65" />
      <circle cx="208" cy="137" r="11" fill="var(--bear-cheek)" opacity="0.65" />

      <g className="bear-muzzle">
        <ellipse
          cx="160"
          cy="138"
          rx="35"
          ry="26"
          fill="var(--bear-muzzle)"
          stroke="var(--bear-line)"
          strokeWidth="4"
        />
        <ellipse cx="160" cy="128" rx="12" ry="8.5" fill="var(--bear-line)" />
        <path
          d="M160 140 Q160 149 148 150 M160 140 Q160 149 172 150"
          fill="none"
          stroke="var(--bear-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      <g className="bear-eye bear-eye--left">
        <circle cx="133" cy="111" r="6.5" fill="var(--bear-line)" />
        <circle cx="131.5" cy="109" r="2" fill="var(--bear-muzzle)" />
      </g>
      <g className="bear-eye bear-eye--right">
        <circle cx="187" cy="111" r="6.5" fill="var(--bear-line)" />
        <circle cx="185.5" cy="109" r="2" fill="var(--bear-muzzle)" />
      </g>
    </g>
  </svg>
);

const FishToken = ({ tone, index }) => (
  <svg
    className="fish-token"
    data-tone={tone}
    style={{ "--fish-index": Math.min(index, 12) }}
    viewBox="0 0 72 44"
    aria-hidden="true"
    focusable="false"
  >
    <path
      className="fish-token__tail"
      d="M52 22 L69 9 L65 22 L69 35 Z"
      strokeLinejoin="round"
    />
    <path
      className="fish-token__fin"
      d="M27 10 Q35 2 44 11 Z"
      strokeLinejoin="round"
    />
    <ellipse className="fish-token__body" cx="33" cy="22" rx="23" ry="14" />
    <circle className="fish-token__eye" cx="20" cy="19" r="3.2" />
    <circle cx="19" cy="18" r="1.1" fill="var(--bear-muzzle)" />
    <path
      className="fish-token__smile"
      d="M16 26 Q21 29 26 26"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const BearCatch = ({ completedTasks, totalTasks }) => {
  const growthSteps = Math.min(completedTasks, MAX_GROWTH_STEPS);
  const hasFish = completedTasks > 0;
  const bearLabel = getBearLabel(completedTasks);
  const fishLabel = `${completedTasks} fish`;

  const copy = hasFish
    ? `${completedTasks} of ${totalTasks} ${totalTasks === 1 ? "note is" : "notes are"} finished, so the baby bear has ${completedTasks} fish in the pond.`
    : "The baby bear is waiting by the pond. Finish a note and it will catch its first fish.";

  return (
    <section
      className="bear-catch"
      aria-labelledby="bear-catch-title"
      style={{ "--bear-growth": growthSteps }}
    >
      <div className="bear-stage">
        <span className="bear-stage__sun" aria-hidden="true" />
        <span className="bear-stage__badge">{bearLabel}</span>

        <div
          className="bear-stage__bear"
          role="img"
          aria-label={
            hasFish
              ? `A happy baby bear holding a fish. ${completedTasks} fish caught so far.`
              : "A baby bear waiting to catch its first fish."
          }
        >
          <BearIllustration hasFish={hasFish} />
        </div>

        <span className="bear-stage__water" aria-hidden="true" />
      </div>

      <div className="bear-catch__content">
        <div className="bear-catch__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              Desk / Catch
            </p>
            <h2 id="bear-catch-title">The bear&apos;s little catch.</h2>
          </div>
          <span className="bear-catch__count" aria-label={fishLabel}>
            {completedTasks} fish
          </span>
        </div>

        <p className="bear-catch__copy">{copy}</p>

        <div
          className={`bear-catch__pond ${completedTasks === 0 ? "is-empty" : ""}`}
        >
          {completedTasks === 0 ? (
            <p className="bear-catch__empty">
              The pond is quiet for now. Complete a note and the bear will take
              a fish.
            </p>
          ) : (
            <div className="bear-catch__fish-grid" aria-hidden="true">
              {Array.from({ length: completedTasks }, (_, index) => (
                <FishToken
                  key={index}
                  tone={index % FISH_TONES}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>

        <p className="bear-catch__hint">
          Every completed note adds one fish and helps the bear grow.
        </p>
      </div>
    </section>
  );
};

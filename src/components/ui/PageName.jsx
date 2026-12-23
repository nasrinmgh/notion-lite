import "./PageName.css";

export const PageName = ({ eyebrow, title, description, aside }) => (
  <header className="page-head">
    <div className="page-head__copy">
      {eyebrow && (
        <p className="eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}
      <h1 className="page-title">{title}</h1>
      {description && <p className="page-sub">{description}</p>}
    </div>

    {aside && <div className="page-head__aside">{aside}</div>}
  </header>
);

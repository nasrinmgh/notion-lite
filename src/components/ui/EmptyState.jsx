import "./EmptyState.css";

export const EmptyState = ({ icon, title, message }) => {
  const Icon = icon;

  return (
    <section className="empty-state" aria-live="polite">
      <div className="empty-state__art" aria-hidden="true">
        <span className="empty-state__sun" />
        <span className="empty-state__sheet">
          <Icon size={42} strokeWidth={1.5} />
        </span>
        <span className="empty-state__rule empty-state__rule--one" />
        <span className="empty-state__rule empty-state__rule--two" />
        <span className="empty-state__rule empty-state__rule--three" />
        <span className="empty-state__star">✦</span>
      </div>

      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__message">{message}</p>
    </section>
  );
};

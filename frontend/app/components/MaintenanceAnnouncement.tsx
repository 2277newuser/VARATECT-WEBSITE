export default function MaintenanceAnnouncement() {
  const message =
    "VARATECT website is under maintenance. Some sections may be temporarily unavailable.";

  return (
    <aside
      className="maintenance-announcement"
      aria-label="Maintenance announcement"
    >
      <div className="maintenance-announcement__viewport">
        <div className="maintenance-announcement__track" aria-hidden="true">
          <span>{message}</span>
          <span>{message}</span>
        </div>
        <p className="sr-only">{message}</p>
      </div>
    </aside>
  );
}

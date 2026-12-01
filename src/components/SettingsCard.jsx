import "./SettingsCard.css";

function SettingsCard({ title, description, buttonLabel }) {
  return (
    <div className="settings-card">
      <div className="cardText">
        <p className="settings-card__title">{title}</p>
        <p className="settings-card__description">{description}</p>
      </div>
      <button className="saveButton save">{buttonLabel}</button>
    </div>
  );
}

export default SettingsCard;

import "./SettingsCard.css";

function SettingsCard({ title, description, buttonLabel }) {
  return (
    <div className="card">
      <div className="cardText">
        <p className="title">{title}</p>
        <p className="description">{description}</p>
      </div>
      <button className="saveButton save">{buttonLabel}</button>
    </div>
  );
}

export default SettingsCard;

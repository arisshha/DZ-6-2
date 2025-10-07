export default function IconSwitch({ icon, onSwitch }) {
    return (
      <button className="icon-switch" type="button" onClick={onSwitch} aria-label="switch view">
        <span className="material-icons">{icon}</span>
      </button>
    );
  }
  
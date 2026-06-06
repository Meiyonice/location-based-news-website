import { FaTimes, FaExclamationTriangle } from "react-icons/fa";

function ApiAlert({ message, onDismiss }) {
  return (
    <div className="api-alert">
      <FaExclamationTriangle className="api-alert-icon" />
      <span className="api-alert-text">{message}</span>
      <button className="api-alert-close" onClick={onDismiss} aria-label="Dismiss">
        <FaTimes />
      </button>
    </div>
  );
}

export default ApiAlert;
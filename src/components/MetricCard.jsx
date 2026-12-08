
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function MetricCard(props) {
  return (
    <div className="metric-card">

      <div className="metric-card-header">
        <span className="metric-card-title">
          {props.title}
        </span>

        <span className="metric-card-icon">
            <FontAwesomeIcon icon={props.icon} />
        </span>
      </div>

      <div className="metric-card-value">
        {props.value}
      </div>

      <div className="metric-card-footer">
        <span className={`metric-change ${
            props.change.startsWith("-") ? "negative" : "positive"
         }`}>
            {props.change}
        </span>

        <span className="metric-card-description">
          {props.description}
        </span>
      </div>

    </div>
  );
}

export default MetricCard;

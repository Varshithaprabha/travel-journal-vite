import { FaMapMarkerAlt } from "react-icons/fa";

function Card(props) {
  return (
    <div className="card">
      <img
        src={props.item.imageUrl}
        alt={props.item.title}
        className="card--image"
      />

      <div className="card--info">
        <div className="card--location">
          <span className="card--country">
            <FaMapMarkerAlt className="pin-icon" /> {props.item.location}
          </span>
          <a
            href={props.item.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="card--map-link"
          >
            View on Google Maps
          </a>
        </div>

        <h2 className="card--title">{props.item.title}</h2>
        <p className="card--dates">
          {props.item.startDate} - {props.item.endDate}
        </p>
        <p className="card--description">{props.item.description}</p>
      </div>
    </div>
  );
}

export default Card;


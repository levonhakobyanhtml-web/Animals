import "./Cards.css";

function Animal({ name, description, image }) {
  return (
    <div className="card">
      <img className="card-img" src={image} alt={name} />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Animal;
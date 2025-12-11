import Image from "next/image";

// This component accepts 'name' and 'image' as props
const ContributorCard = ({ name, image }) => {
  return (
    <div className="card contributor-card">
      {image && (
        <Image
          src={image}
          alt={`Profile of ${name}`}
          width={48}
          height={48}
          className="avatar"
        />
      )}
      <h4>{name}</h4>
    </div>
  );
};

export default ContributorCard;

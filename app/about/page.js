import ContributorCard from "../../components/card/ContributorCard";

export const metadata = {
  title: "About | Next.js Starter Kit",
  description: "Learn more about this boilerplate project.",
};

const AboutPage = () => {
  return (
    <main>
      <h1>About Nexcratch!</h1>
      <p style={{ color: "#4b5563", lineHeight: "1.8" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque ipsa
        accusamus quaerat nulla modi exercitationem id earum delectus sit
        dolore. Magnam eius, quasi et sunt quia dignissimos temporibus? Quo,
        nostrum?
      </p>
      <div>
        <h3>Contributor:</h3>
        <ContributorCard
          name="Jose Maria Ipio"
          image="https://avatars.githubusercontent.com/u/33196540?v=4&size=64"
        />
      </div>
    </main>
  );
};

export default AboutPage;

import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <img
        src="/images/headshot.svg"
        alt="Polly Reyes"
        className="hero-headshot"
        width={120}
        height={120}
      />
      <h1>Polly Reyes</h1>
      <p className="tagline">Developer &amp; Writer</p>
      <p className="bio">
        Building things on the web and sharing what I learn along the way.
      </p>
    </section>
  );
};

export default Hero;

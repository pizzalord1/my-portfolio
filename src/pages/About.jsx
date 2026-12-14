import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="about-me-page">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="compatibility-notice" role="status">
        Compatibility notice: Some interactive features may not work.
        Enable JavaScript or try a newer browser if something is missing.
      </div>
      <main id="main-content">
        <h1>Hello, I'm Xavier. My pronouns are he/him.</h1>
        <h2>The song I'm interested in right now</h2>
        <div className="spotify-embed">
          <iframe
            title="Spotify music player"
            src="https://open.spotify.com/embed/track/1DidXplJuVK5wLrLpUupwM?utm_source=generator&amp;si=cbb5b3d38ce54d09"
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
        <p className="musictextColor">
          <a href="https://open.spotify.com/track/4U0wNvX09APPfe8TGIYHoO?si=7769c58d4b4d4f31">
            <em>Music has touched generations, liberated cultures. Made people fall in love, made people cry. It's true emotion.</em>
          </a>
        </p>

        <pre role="img" aria-label="ASCII art of a screwdriver">{`                !
                |
                |    |~/
                |   _|~
  .============.|  (_|   |~/
.-;____________;|.      _|~
| [_________I__] |     (_|
|  """"" (_) (_) |
| .=====..=====. |
| |:::::||:::::| |
| '=====''=====' |
'----------------'`}</pre>
        <Link className="basicButton" to="/">Back to home</Link>
      </main>
    </div>
  )
}

export default About

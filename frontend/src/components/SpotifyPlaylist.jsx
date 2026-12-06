import "./SpotifyPlaylist.css";

function SpotifyPlaylist() {
  return (
    <section className="spotify-playlist">
      <iframe
        data-testid="embed-iframe"
        style={{ borderRadius: "12px" }}
        src="https://open.spotify.com/embed/playlist/3FmRLzZpslYD5r9Ep8jcnu?utm_source=generator&theme=0&si=03c0106da099463a"
        width="100%"
        height="152"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Lazy Pom Cafe Playlist"
      ></iframe>
    </section>
  );
}

export default SpotifyPlaylist;

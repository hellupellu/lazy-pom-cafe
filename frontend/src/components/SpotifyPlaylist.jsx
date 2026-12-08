import "./SpotifyPlaylist.css";

function SpotifyPlaylist() {
  return (
    <div className="spotify-playlist">
      <iframe
        data-testid="embed-iframe"
        src="https://open.spotify.com/embed/playlist/3FmRLzZpslYD5r9Ep8jcnu?utm_source=generator&theme=0&si=03c0106da099463a"
        height="152"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Lazy Pom Cafe Playlist"
      ></iframe>
    </div>
  );
}

export default SpotifyPlaylist;

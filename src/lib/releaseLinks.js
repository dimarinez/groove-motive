// Unverified destinations stay explicit searches rather than guessed release URLs.
export function releaseLinks(release) {
  const query = encodeURIComponent(`${release.artist} ${release.title}`);
  return [
    { name: 'Beatport', url: release.buyUrl || `https://www.beatport.com/search?q=${query}`, direct: Boolean(release.buyUrl) },
    { name: 'Spotify', url: release.spotify || `https://open.spotify.com/search/${query}`, direct: Boolean(release.spotify) },
    { name: 'Apple Music', url: release.appleMusic || `https://music.apple.com/us/search?term=${query}`, direct: Boolean(release.appleMusic) },
  ];
}

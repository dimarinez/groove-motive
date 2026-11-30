// Only verified direct destinations are exposed on the site.
export function releaseLinks(release) {
  return [
    { name: 'Beatport', url: release.buyUrl, direct: true },
    { name: 'Spotify', url: release.spotify, direct: true },
    { name: 'Apple Music', url: release.appleMusic, direct: true },
  ].filter(link => link.url);
}

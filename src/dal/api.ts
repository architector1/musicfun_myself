const apiKey = import.meta.env.VITE_API_KEY;
const headers: HeadersInit = {};

if(apiKey) {
headers['api-key'] = apiKey

}
export function getTrack(trackId: string | null) {
    return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + trackId, {
        headers: headers
    }).then(res => res.json());
}

export function getTracks() {
    return fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5', {
            headers:  headers
        }).then(res => res.json())
}
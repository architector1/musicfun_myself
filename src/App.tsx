import { useEffect, useState, type CSSProperties } from 'react'
import './App.css'

type TrackListItemResource = {
  id: string
  attributes: TrackListItemAttributes
}

type TrackListItemAttributes = {
  title: string
  attachments: TrackAttachments
}

type TrackAttachments = {
  url: string
}

type TrackDetailsResource = {
  id: string
  attributes: TrackDetailsAttributes
}

type TrackDetailsAttributes = {
  title: string
  lyrics: string
}


export function App() {
  const [tracks, setTracks] = useState<TrackListItemResource[] | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null)
  const [selectedTrack, setSelectedTrack] = useState<TrackDetailsResource | null>(null)

  useEffect(() => {
    fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks?pageSize=5', {
      headers: {
        'api-key': 'a08e767c-9244-44c9-8e82-dde8d7d5c900'
      }
    }).then(res => res.json())
      .then((json) => {
        setTracks(json.data)
      })
  }, [])

  const handleClickSelect = (trackId: string) => {
    setSelectedTrackId(trackId);

    fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks/' + trackId, {
      headers: {
        'api-key': 'a08e767c-9244-44c9-8e82-dde8d7d5c900'
      }

    }).then(res => res.json())
      .then(json => {
        setSelectedTrack(json.data)
      })

  }

  return <>

    <h1>Musicfun Player</h1>
    {tracks === null && <span>Loading...</span>}
    {tracks?.length === 0 && <span>No tracks</span>}

    <ul>
      {tracks?.map((track) => {
        const handleClick = () => handleClickSelect(track.id)
        const style: CSSProperties = {};

        if (track.id === selectedTrackId) {
          style.border = '1px solid orange'
        }
        return <li key={track.id} style={style}>

          <div onClick={handleClick} >{track.attributes.title}</div>
          <audio src={track.attributes.attachments.url} controls></audio>

        </li>


      })}
    </ul>

    <hr style={{ width: '100%' }} />
    <h3>Track Details</h3>
    {!selectedTrackId && <span>No tracks</span>}
    {selectedTrackId && !selectedTrack && <span>Loading...</span>}
    {selectedTrack && selectedTrack.id === selectedTrackId &&
      <div>
        <h3>{selectedTrack.attributes.title}</h3>
        <h4>{selectedTrack.attributes.lyrics}</h4>
      </div>
    }
    {selectedTrack && selectedTrackId && selectedTrack.id !== selectedTrackId && <span>Loading...</span>}
  </>
}



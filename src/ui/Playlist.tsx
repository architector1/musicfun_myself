import { useTracks } from "../bll/useTracks";
import { TrackItem } from "./TrackItem";
import style from "./Playlist.module.css"

type Props = {
    selectedTrackId: string | null
    handleClickSelect: (trackId: string | null) => void
}


export function Playlist(props: Props) {

    const { tracks } = useTracks()


    return <>

        {tracks === null && <span>Loading...</span>}
        {tracks?.length === 0 && <span>No tracks</span>}

        <ul className={style.tracks}>
            {tracks?.map((track) => {


                return  <TrackItem key={track.id} track={track} 
                    isSelected={track.id === props.selectedTrackId}
                    onTrackSelect={props.handleClickSelect}
                    />
                


            })}
        </ul></>;
}

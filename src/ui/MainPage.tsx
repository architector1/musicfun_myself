import { PageTitle } from "./PageTitle";
import { Playlist } from "./Playlist";
import { TrackDetails } from "./TrackDetails";
import { useTrackSelection } from "../bll/useTrackSelection";

export function ManePage() {
    
    const {selectedTrackId, onTrackSelect} = useTrackSelection()

    return <>
        <PageTitle value='MusicFun' />
        <Playlist selectedTrackId={selectedTrackId} 
        handleClickSelect={onTrackSelect}
        />
        <TrackDetails selectedTrackId={selectedTrackId}/>

    </>
}



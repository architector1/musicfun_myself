import { PageTitle } from "./PageTitle";
import { Playlist } from "./Playlist";
import { TrackDetails } from "./TrackDetails";
import { useTrackSelection } from "../bll/useTrackSelection";

export function ManePage() {
    
    const {selectedTrackId, onTrackSelect} = useTrackSelection()

    return <>
        <PageTitle value='Musicfun Player' />
        <Playlist selectedTrackId={selectedTrackId} 
        handleClickSelect={onTrackSelect}
        />
        <hr style={{width: '100%'}}/>
        <TrackDetails selectedTrackId={selectedTrackId}/>

    </>
}



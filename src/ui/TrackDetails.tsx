import { useTrack } from "../bll/useTrack";
import styles from "./TrackDetails.module.css"

type Props = {
    selectedTrackId: string | null
}

export function TrackDetails(props: Props) {

    const {selectedTrack} = useTrack(props.selectedTrackId)

    return <div className={styles.track}>
        <h2 >Track Details</h2>
        {!props.selectedTrackId && <span>No tracks</span>}
        {props.selectedTrackId && !selectedTrack && <span>Loading...</span>}
        {selectedTrack && selectedTrack.id === props.selectedTrackId &&
            <div>
                <h3>{selectedTrack.attributes.title}</h3>
                <h4>{selectedTrack.attributes.lyrics}</h4>
            </div>}
        {selectedTrack && props.selectedTrackId && selectedTrack.id !== props.selectedTrackId && <span>Loading...</span>}
    </div>;
}

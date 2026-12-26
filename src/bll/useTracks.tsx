import { useState, useEffect } from "react";
import { getTracks } from "../dal/api";
import type { TrackListItemResource } from "../dal/types";

export function useTracks() {
    const [tracks, setTracks] = useState<TrackListItemResource[] | null>(null);


    useEffect(() => {

        getTracks().then((json) => {
            setTracks(json.data);
        });
    }, []);

    return { tracks };
}

import { useState, useEffect } from "react";
import { getTrack } from "../dal/api";
import type { TrackDetailsResource } from "../dal/types";

export function useTrack(trackId: string | null) {

    const [selectedTrack, setSelectedTrack] = useState<TrackDetailsResource | null>(null);

    useEffect(() => {
        if (!trackId) return;

        getTrack(trackId).then(json => {
            setSelectedTrack(json.data);
        });

    }, [trackId]);

    return { selectedTrack };
}

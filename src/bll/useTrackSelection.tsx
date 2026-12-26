import { useState } from "react";

export function useTrackSelection() {
    const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

    const onTrackSelect = (trackId: string | null) => {
        setSelectedTrackId(trackId);
    };


    return { selectedTrackId, onTrackSelect };
}

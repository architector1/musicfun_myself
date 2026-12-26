export type TrackListItemResource = {
  id: string
  attributes: TrackListItemAttributes
}

export type TrackListItemAttributes = {
  title: string
  attachments: TrackAttachments[]
}

export type TrackAttachments = {
  url: string
}

export type TrackDetailsResource = {
  id: string
  attributes: TrackDetailsAttributes
}

export type TrackDetailsAttributes = {
  title: string
  lyrics: string
}

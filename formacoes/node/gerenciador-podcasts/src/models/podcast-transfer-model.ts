import type { Podcast, PodcastError } from "./podcasts-model";

export interface PodCastTransferModel {
    statusCode: number;
    body: Podcast[] | PodcastError;
}
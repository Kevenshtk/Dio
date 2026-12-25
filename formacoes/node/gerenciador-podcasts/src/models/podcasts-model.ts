export interface Podcast {
  podcastName: string;
  episode: string;
  videoId: string;
  categories: string[];
}

export interface PodcastError{
  message: string;
}

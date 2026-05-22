import type { PageServerLoad } from "./$types";
import type { PageLoadProps } from "$lib/types/page";
import { getAccessToken, getTopTracks, currentlyPlaying } from "$lib/server/spotify.server";
import { portfolioConfig } from "$lib/portfolio.config";

export const load: PageServerLoad = async (): Promise<PageLoadProps> => {
    // If dynamic API is disabled in config, or if environment variables are missing,
    // gracefully fall back to static tracks and now playing fallback from portfolioConfig
    if (!portfolioConfig.spotify.useDynamicAPI) {
        return {
            topTracks: portfolioConfig.spotify.topTracksStatic.map((t) => ({
                title: t.title,
                artist: t.artist,
                url: t.url,
                coverImage: { url: t.coverImageURL, width: 300, height: 300 },
                albumName: t.albumName
            })),
            nowPlaying: portfolioConfig.spotify.nowPlayingStatic ? {
                isPlaying: portfolioConfig.spotify.nowPlayingStatic.isPlaying,
                title: portfolioConfig.spotify.nowPlayingStatic.title,
                artist: portfolioConfig.spotify.nowPlayingStatic.artist,
                albumImageURL: portfolioConfig.spotify.nowPlayingStatic.albumImageURL,
                songURL: portfolioConfig.spotify.nowPlayingStatic.songURL,
                album: portfolioConfig.spotify.nowPlayingStatic.album
            } : null,
            type: "success"
        };
    }

	try {
        const accessToken = await getAccessToken();
        const [topTracks, nowPlaying] = await Promise.all([
            getTopTracks(accessToken),
            currentlyPlaying(accessToken)
        ]);

        return {
            topTracks,
            nowPlaying,
            type: "success"
        }
    } catch (error) {
        console.error('Failed to fetch Spotify data (falling back to static):', error);

        // Fallback to static tracks if the API fails
        return {
            topTracks: portfolioConfig.spotify.topTracksStatic.map((t) => ({
                title: t.title,
                artist: t.artist,
                url: t.url,
                coverImage: { url: t.coverImageURL, width: 300, height: 300 },
                albumName: t.albumName
            })),
            nowPlaying: portfolioConfig.spotify.nowPlayingStatic ? {
                isPlaying: portfolioConfig.spotify.nowPlayingStatic.isPlaying,
                title: portfolioConfig.spotify.nowPlayingStatic.title,
                artist: portfolioConfig.spotify.nowPlayingStatic.artist,
                albumImageURL: portfolioConfig.spotify.nowPlayingStatic.albumImageURL,
                songURL: portfolioConfig.spotify.nowPlayingStatic.songURL,
                album: portfolioConfig.spotify.nowPlayingStatic.album
            } : null,
            type: "success"
        };
    }
};
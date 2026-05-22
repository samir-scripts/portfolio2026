import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getAccessToken, currentlyPlaying } from '$lib/server/spotify.server';
import { portfolioConfig } from '$lib/portfolio.config';

export const GET: RequestHandler = async () => {
    if (!portfolioConfig.spotify.useDynamicAPI) {
        return json(portfolioConfig.spotify.nowPlayingStatic ? {
            isPlaying: portfolioConfig.spotify.nowPlayingStatic.isPlaying,
            title: portfolioConfig.spotify.nowPlayingStatic.title,
            artist: portfolioConfig.spotify.nowPlayingStatic.artist,
            albumImageURL: portfolioConfig.spotify.nowPlayingStatic.albumImageURL,
            songURL: portfolioConfig.spotify.nowPlayingStatic.songURL,
            album: portfolioConfig.spotify.nowPlayingStatic.album
        } : null);
    }

    try {
        const accessToken = await getAccessToken();
        const nowPlaying = await currentlyPlaying(accessToken);
        return json(nowPlaying);
    } catch (error) {
        console.error('Failed to fetch currently playing live (falling back to static):', error);
        return json(portfolioConfig.spotify.nowPlayingStatic ? {
            isPlaying: portfolioConfig.spotify.nowPlayingStatic.isPlaying,
            title: portfolioConfig.spotify.nowPlayingStatic.title,
            artist: portfolioConfig.spotify.nowPlayingStatic.artist,
            albumImageURL: portfolioConfig.spotify.nowPlayingStatic.albumImageURL,
            songURL: portfolioConfig.spotify.nowPlayingStatic.songURL,
            album: portfolioConfig.spotify.nowPlayingStatic.album
        } : null);
    }
};
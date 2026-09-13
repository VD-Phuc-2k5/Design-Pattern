import { MediaPlayerState } from "./interfaces";

class MediaPauseState implements MediaPlayerState {
    play(): void {
        console.log("Resuming the media.");
    }

    pause(): void {
        console.log("Media is already paused.");
    }

    stop(): void {
        console.log("Stopping the media.");
    }
}

export { MediaPauseState };

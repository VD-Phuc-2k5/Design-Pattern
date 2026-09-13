import { MediaPlayerState } from "./interfaces";

class MediaPlayState implements MediaPlayerState {
    play(): void {
        console.log("Media is already playing.");
    }

    pause(): void {
        console.log("Pausing the media.");
    }

    stop(): void {
        console.log("Stopping the media.");
    }
}

export { MediaPlayState };

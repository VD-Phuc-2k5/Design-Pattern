import { MediaPlayerState } from "./interfaces";

class MediaStopState implements MediaPlayerState {
    play(): void {
        console.log("Playing the media.");
    }

    pause(): void {
        console.log("Media is already stopped. Cannot pause.");
    }

    stop(): void {
        console.log("Media is already stopped.");
    }
}

export { MediaStopState };

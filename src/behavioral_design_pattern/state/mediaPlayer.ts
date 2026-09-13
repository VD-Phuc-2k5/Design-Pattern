import { MediaPlayerState } from "./interfaces";

class MediaPlayer {
    constructor(private state: MediaPlayerState) {}

    public setState(state: MediaPlayerState): void {
        this.state = state;
    }

    public play(): void {
        this.state.play();
    }

    public pause(): void {
        this.state.pause();
    }

    public stop(): void {
        this.state.stop();
    }
}

export { MediaPlayer };

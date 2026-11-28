import type { Locator, Page } from '@playwright/test';

export class ArtistVideoPage {
  readonly heading: Locator;
  readonly preview: Locator;
  readonly loadLink: Locator;
  readonly privacyNotice: Locator;
  readonly iframe: Locator;
  readonly playerError: Locator;
  private readonly media: Locator;

  constructor(private readonly page: Page) {
    const section = page.locator('#erkl_rvideo');
    this.heading = section.getByRole('heading', { level: 2, name: 'Wie arbeitet die GVL und wie kann ich mit ihr Geld verdienen?' });
    this.preview = section.locator('.js-youtube-2click');
    this.loadLink = section.getByRole('link', { name: 'Video per Klick laden', exact: true });
    this.privacyNotice = section.getByText('Mit dem Laden der Videos akzeptieren Sie die Datenschutzerklärung von Vimeo.', { exact: true });
    this.iframe = section.locator('iframe');
    const player = this.iframe.contentFrame();
    this.playerError = player.getByRole('heading', {
      name: "We couldn't verify the security of your connection.",
      exact: true,
    });
    // Read the browser's standard media element inside the actual Vimeo frame.
    this.media = player.locator('video');
  }

  async openSection(): Promise<void> {
    await this.page.getByRole('link', { name: 'Erklärvideo', exact: true }).click();
  }

  async revealConsent(): Promise<void> {
    await this.preview.click();
  }

  async load(): Promise<number> {
    const [response] = await Promise.all([
      this.page.waitForResponse((response) => {
        const url = new URL(response.url());
        return url.hostname === 'player.vimeo.com' && url.pathname === '/video/527251190';
      }),
      this.loadLink.click(),
    ]);
    return response.status();
  }

  async state() {
    return this.media.evaluate((video: HTMLVideoElement) => ({
      time: video.currentTime,
      paused: video.paused,
      ready: video.readyState,
      duration: video.duration,
      seekStart: video.seekable.length ? video.seekable.start(0) : null,
      seekEnd: video.seekable.length ? video.seekable.end(0) : null,
      muted: video.muted,
      volume: video.volume,
      fullscreenEnabled: video.ownerDocument.fullscreenEnabled,
      fullscreen: video.ownerDocument.fullscreenElement === video,
    }));
  }

  async waitForMedia(): Promise<void> {
    await this.media.waitFor({ state: 'attached', timeout: 8_000 });
  }

  async play(): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement) => video.play());
  }

  async pause(): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement) => video.pause());
  }

  async staysPaused(position: number): Promise<boolean> {
    return this.media.evaluate(async (video: HTMLVideoElement, position) => {
      const observeUntil = performance.now() + 750;
      while (performance.now() < observeUntil) {
        if (!video.paused || video.currentTime !== position) return false;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      }
      return video.paused && video.currentTime === position;
    }, position);
  }

  async seek(position: number): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement, position) => {
      video.currentTime = position;
    }, position);
  }

  async mute(muted: boolean): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement, muted) => {
      video.muted = muted;
    }, muted);
  }

  async setVolume(volume: number): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement, volume) => {
      video.volume = volume;
    }, volume);
  }

  async setFullscreen(enabled: boolean): Promise<void> {
    await this.media.evaluate((video: HTMLVideoElement, enabled) =>
      enabled ? video.requestFullscreen() : video.ownerDocument.exitFullscreen(), enabled);
  }
}

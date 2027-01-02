import { inject, Service, signal } from "@angular/core";
import { SwUpdate } from "@angular/service-worker";

@Service()
export class VersionUpdateService {
  private readonly workerUpdates = inject(SwUpdate);

  public newVersionReady = signal(false);

  constructor() {
    this.workerUpdates.versionUpdates.subscribe((versionUpdate) => {
      switch (versionUpdate.type) {
        case "VERSION_DETECTED":
          console.info(`Downloading new app version: ${versionUpdate.version.hash}`);
          break;

        case "VERSION_READY":
          console.info(`Current app version: ${versionUpdate.currentVersion.hash}`);
          console.info(
            `New app version ready for use: ${versionUpdate.latestVersion.hash}`
          );
          this.newVersionReady.set(true);
          break;

        case "VERSION_INSTALLATION_FAILED":
          console.info(
            `Failed to install app version '${versionUpdate.version.hash}': ${versionUpdate.error}`
          );
          break;
      }
    });
  }

  public installUpdate(): void {
    document.location.reload();
  }
}

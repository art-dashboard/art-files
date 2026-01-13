import { Component } from "@angular/core";
import { ConfigService } from "../../services/config-service/config.service";
import { environment } from "../../../environments/environment.dev";

@Component({
  selector: "app-artwork-page",
  standalone: false,
  templateUrl: "./artwork-page.component.html",
  styleUrl: "./artwork-page.component.css",
})
export class ArtworkPageComponent {
  public envUrl = environment.configUrl;

  public artCollectionsContent: any[] = [];
  public collectionsPageContent: any;
  public artDashboardPageContent: any;

  // 🔗 Slugs from config
  public slugsLink: string[] = [];

  constructor(private configService: ConfigService) {
    this.artCollectionsContent = this.configService.get("artCollections");
    this.collectionsPageContent =
      this.configService.get("websitePages").collectionsPage;
    this.artDashboardPageContent =
      this.configService.get("websitePages").artDashboardPage;

    // 👉 slugs in SAME ORDER as collections
    this.slugsLink = this.configService.get("slugsLink");

    this.slugsLink.forEach((s) => {});
  }
}

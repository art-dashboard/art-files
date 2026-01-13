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
  public artCollectionsContent: any;
  public collectionsPageContent: any;
  public artDashboardPageContent: any;
  public artWorkContent: any = [];

  constructor(private configService: ConfigService) {
    this.artCollectionsContent = configService.get("artCollections");
    this.collectionsPageContent =
      configService.get("websitePages").collectionsPage;
    this.artDashboardPageContent =
      configService.get("websitePages").artDashboardPage;
    const allPaths = this.artCollectionsContent.map((c: any) => c.configPath);
    console.log(allPaths);
    console.log(this.envUrl);
  }
}

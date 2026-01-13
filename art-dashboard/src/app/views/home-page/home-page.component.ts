import { Component } from "@angular/core";
import { ConfigService } from "../../services/config-service/config.service";

@Component({
  selector: "app-home-page",
  standalone: false,
  templateUrl: "./home-page.component.html",
  styleUrl: "./home-page.component.css",
})
export class HomePageComponent {
  public artistProfile: any;
  public artisticJourney: any;
  public homePageContent: any;

  constructor(private configService: ConfigService) {
    this.artistProfile = configService.get("artistProfile");
    this.artisticJourney = configService.get("artisticJourney");
    this.homePageContent = this.configService.get("websitePages")["homePage"];
    console.log(this.artistProfile, "atrist profile");
    console.log(this.artisticJourney, "atristic Journey");
    debugger;
    console.log(this.homePageContent, "home page content");
  }
}

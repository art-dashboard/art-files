import { Component } from "@angular/core";
import { ConfigService } from "../../services/config-service/config.service";

@Component({
  selector: "app-about-page",
  standalone: false,
  templateUrl: "./about-page.component.html",
  styleUrl: "./about-page.component.css",
})
export class AboutPageComponent {
  public aboutMePageContent: any;

  constructor(private configService: ConfigService) {
    this.aboutMePageContent = configService.get("websitePages").aboutMePage;
  }
}

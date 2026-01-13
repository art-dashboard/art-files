import { Component } from "@angular/core";
import { ConfigService } from "./services/config-service/config.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  standalone: false,
  styleUrl: "./app.component.css",
})
export class AppComponent {
  constructor(private configService: ConfigService) {
    this.configService.loadConfig();
  }
  title = "art-dashboard";
}

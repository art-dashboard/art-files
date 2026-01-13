import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ChildConfigService } from "../../services/child-config/child-config.service";
import { environment } from "../../../environments/environment.dev";

@Component({
  selector: "app-art-piece-page",
  standalone: false,
  templateUrl: "./art-piece-page.component.html",
  styleUrls: ["./art-piece-page.component.css"],
})
export class ArtPiecePageComponent implements OnInit {
  // 🔓 must be PUBLIC for HTML access
  public slugInput: string | null = "";
  public envUrl = environment.configUrl;

  public configUrl = "";
  public imagesStub: string[] = [];
  public configValue: any;

  constructor(
    private route: ActivatedRoute,
    private childConfigService: ChildConfigService
  ) {}

  ngOnInit() {
    this.slugInput = this.route.snapshot.paramMap.get("slug");

    if (!this.slugInput) return;

    // path to config.json
    this.configUrl =
      this.envUrl + "Art-Files/" + this.slugInput + "/config.json";

    // base path for images
    const imageBase = this.envUrl + "Art-Files/" + this.slugInput + "/";

    console.log("Config URL:", this.configUrl);

    this.childConfigService
      .getConfigValue(this.configUrl)
      .subscribe((data: any) => {
        this.configValue = data;
        console.log("retrieved configValue", this.configValue);

        // 🔥 build image urls once config arrives
        this.buildImages(imageBase, this.configValue.totalImages);
      });
  }

  buildImages(base: string, total: number) {
    this.imagesStub = [];
    for (let i = 1; i <= total; i++) {
      this.imagesStub.push(base + i + ".jpg");
    }
  }

  // helpers for template
  objectKeys(obj: any): string[] {
    return Object.keys(obj || {});
  }

  isArray(val: any): boolean {
    return Array.isArray(val);
  }
}

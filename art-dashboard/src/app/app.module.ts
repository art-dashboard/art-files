import { APP_INITIALIZER, NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { NavbarComponent } from "./commons/navbar/navbar.component";
import { HomePageComponent } from "./views/home-page/home-page.component";
import { AboutPageComponent } from "./views/about-page/about-page.component";
import { ArtworkPageComponent } from "./views/artwork-page/artwork-page.component";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { ConfigService } from "./services/config-service/config.service";
import { ContactPageComponent } from "./views/contact-page/contact-page.component";
import { ArtPiecePageComponent } from './views/art-piece-page/art-piece-page.component';

export function initializeApp(configService: ConfigService) {
  return () => configService.loadConfig();
}

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomePageComponent,
    AboutPageComponent,
    ArtworkPageComponent,
    ContactPageComponent,
    ArtPiecePageComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [
    ConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [ConfigService],
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

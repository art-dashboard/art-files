import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomePageComponent } from "./views/home-page/home-page.component";
import { AboutPageComponent } from "./views/about-page/about-page.component";
import { ArtworkPageComponent } from "./views/artwork-page/artwork-page.component";
import { ContactPageComponent } from "./views/contact-page/contact-page.component";
import { ArtPiecePageComponent } from "./views/art-piece-page/art-piece-page.component";

const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "home", component: HomePageComponent },
  { path: "about", component: AboutPageComponent },
  {
    path: "art-work",
    children: [
      { path: "", component: ArtworkPageComponent },
      { path: ":slug", component: ArtPiecePageComponent },
    ],
  },
  { path: "contact", component: ContactPageComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}

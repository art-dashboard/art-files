import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ChildConfigService {
  constructor(private httpClient: HttpClient) {}

  public getConfigValue(configUrl: string): Observable<any> {
    console.log(configUrl, "curl service");
    return this.httpClient.get(configUrl);
  }
}

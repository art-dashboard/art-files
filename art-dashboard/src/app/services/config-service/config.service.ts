import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../../environments/environment.dev";
import { UserConfig } from "../../models/UserConfig";
import { BehaviorSubject, firstValueFrom } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ConfigService {
  private envUrl = environment.configUrl;
  private configUrl = this.envUrl + "config.json";

  private configBehaviourSubject = new BehaviorSubject<any>(null);
  public configBS$ = this.configBehaviourSubject.asObservable();

  constructor(private httpClient: HttpClient) {}

  loadConfig(): Promise<void> {
    return firstValueFrom(this.httpClient.get<UserConfig>(this.configUrl)).then(
      (data) => {
        this.configBehaviourSubject.next(data);
        console.log("Config loaded:", data);
      }
    );
  }

  get(key: string): any {
    return this.configBehaviourSubject.value?.[key];
  }
}

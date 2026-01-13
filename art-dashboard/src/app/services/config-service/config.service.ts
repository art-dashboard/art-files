import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.dev';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private configUrl = environment.configUrl;

  constructor(private httpClient: HttpClient) {}

  loadConfig() {
    this.httpClient.get()
  }
}

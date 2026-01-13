import { Component } from '@angular/core';
import { ConfigService } from '../../services/config-service/config.service';

@Component({
  selector: 'app-contact-page',
  standalone: false,
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.css'
})
export class ContactPageComponent {

  public contactPageContent:any;
  constructor(private configService:ConfigService){
    this.contactPageContent = configService.get("websitePages").contactPage;
  }

}

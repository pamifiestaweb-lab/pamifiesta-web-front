import { Component } from '@angular/core';
import { FooterComponent } from "../../organisms/footer/footer.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-layout-default',
  standalone: true,
  imports: [FooterComponent, RouterOutlet],
  templateUrl: './layout-default.component.html',
  styleUrl: './layout-default.component.scss'
})
export class LayoutDefaultComponent {

}

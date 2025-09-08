import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { ExtensionsListsComponent } from "./extensions-lists/extensions-lists.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ExtensionsListsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
}

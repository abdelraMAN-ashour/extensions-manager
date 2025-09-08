import { Component, inject} from '@angular/core';
import { ButtonComponent } from "../shared/button/button.component";
import { ExtensionService } from '../extension.service';
import { ExtensionComponent } from "./extension/extension.component";
import { ModelComponent } from "../model/model.component";
import { ExtensionData } from '../extension.model';

@Component({
  selector: 'app-extensions-lists',
  standalone: true,
  imports: [ButtonComponent, ExtensionComponent, ModelComponent],
  templateUrl: './extensions-lists.component.html',
  styleUrl: './extensions-lists.component.css'
})
export class ExtensionsListsComponent{
  private extensionService=inject(ExtensionService);
  extensions=this.extensionService.getExtensions(0);

  get extns(){
    return this.extensions
  }

  selectedExtension?:ExtensionData;

  activeBtn=0;

  
  onRemoveExtension(data:ExtensionData){
    this.selectedExtension=data;        
  }
  
  onCancel(){
    this.selectedExtension=undefined;
    this.extensions=this.extensionService.getExtensions(this.activeBtn)
  }

  onClick(option:number){
    this.activeBtn=option;
    this.extensions=this.extensionService.getExtensions(option)
  }
}

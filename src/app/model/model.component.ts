import { Component, inject, input, OnInit, output } from '@angular/core';
import { ExtensionData } from '../extension.model';
import { ButtonComponent } from "../shared/button/button.component";
import { ExtensionService } from '../extension.service';

@Component({
  selector: 'app-model',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './model.component.html',
  styleUrl: './model.component.css'
})
export class ModelComponent implements OnInit{
  extension=input.required<ExtensionData>();
  cancel=output<void>();
  private extensionService=inject(ExtensionService);

  imgSrc!:string;
  constructor(){
    let scrollBarWidth=window.innerWidth-document.body.clientWidth
    document.body.style.padding=`0px ${scrollBarWidth}px 0px 0px`
    document.body.classList.add('over-flow');
  }

  ngOnInit(): void {
    this.imgSrc=this.extension().logo.replace('./assets/','');
  }

  onRemoveExtension(){
    this.extensionService.removeExtension(this.extension().name);    
    this.onCancel();
  }
  onCancel(){
    document.body.style.padding=`0px`;
    document.body.classList.remove('over-flow');
    this.cancel.emit();
  }
}

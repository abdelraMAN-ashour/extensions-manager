import { Component, computed, inject, input, OnInit, output } from '@angular/core';
import { ExtensionData } from '../../extension.model';
import { ButtonComponent } from '../../shared/button/button.component';
import { ExtensionService } from '../../extension.service';

@Component({
  selector: 'app-extension',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './extension.component.html',
  styleUrl: './extension.component.css',
})
export class ExtensionComponent implements OnInit{
  extension = input.required<ExtensionData>();
  removeExtension=output<ExtensionData>();
  
  private extensionService=inject(ExtensionService);
  



  imgSrc = computed(() => {
    return this.extension().logo.replace('./assets/', '');
  });

  ngOnInit(): void {
    this.activeBtn=this.extension().isActive;
  }
  
  activeBtn!:boolean

  onClick() {
    this.extensionService.changeActivation(this.extension().name)
    this.activeBtn=!this.activeBtn;
  }

  onRemove(){
    this.removeExtension.emit(this.extension());
  }
}

import { Injectable, signal } from '@angular/core';
import data from './data/data.json';
import { ExtensionData } from './extension.model';

@Injectable({
  providedIn: 'root',
})
export class ExtensionService {
  private extensions = signal<ExtensionData[]>(data);
  allExtensions =this.extensions.asReadonly();

  getExtensions(option:number){
    if(!option)return this.extensions();
    if(option===1)return this.extensions().filter(e=>e.isActive)
    return this.extensions().filter(e=>!e.isActive);
  }

  changeActivation(name:string){
    this.extensions.set(this.extensions().map(e=>{
      return e.name===name?{...e,isActive:!e.isActive}:e;
    }))
  }

  removeExtension(name:string){
    this.extensions.update((data)=>{
      return data.filter((e)=>{
        return e.name!==name;
      })
    })
  }

}

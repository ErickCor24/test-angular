import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-module',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-module.html',
  styleUrl: './input-module.css'
})
export class InputModule {
  @Input() label: string = 'No label insert';
  @Input() type: string = 'text';
  
  @ViewChild('inputElement') inputElement!: ElementRef;

  value = () : string => {
    return this.inputElement.nativeElement.value;
  }


}

import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css'
})
export class Button {

  @Input() label: string = '';
  @Input() variant: 'primary' | 'secondary' | 'tertiary' = 'primary';
  @Input() type: 'button' | 'submit' = 'button';

  @Output() clickEvent = new EventEmitter<void>();

  onClick() {
    this.clickEvent.emit();
  }
}

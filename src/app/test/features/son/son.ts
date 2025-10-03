import { CommonModule, NgIf } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import { User } from '../../../models/user';
import { Button } from "../../../shared/ui/button/button";
import { InputModule } from "../../../shared/ui/input-module/input-module";

@Component({
  selector: 'app-son',
  imports: [CommonModule, Button, InputModule],
  templateUrl: './son.html',
  styleUrl: './son.css'
})
export class Son {

  @ViewChild('name') name!: InputModule;
  @ViewChild('lastname') lastname!: InputModule;
  
  @Output() pushButton = new EventEmitter<User>();

  onPush () {
    const user: User = {
      name: this.name.value(),
      lastname: this.lastname.value()
    }
    this.pushButton.emit(user);
  }

}

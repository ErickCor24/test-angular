import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vehicle } from '../../../models/vehicle';
import { Button } from "../../../shared/ui/button/button";

@Component({
  selector: 'app-form-vehicle',
  imports: [ReactiveFormsModule, Button],
  templateUrl: './form-vehicle.html',
  styleUrl: './form-vehicle.css'
})
export class FormVehicle {

  @Output() onSubmitEvent = new EventEmitter<Vehicle>();


  formGroup: FormGroup = new FormGroup({
    id: new FormControl('', [Validators.required, Validators.min(1)]),
    name: new FormControl('', [Validators.required, Validators.minLength(4)]),
    price: new FormControl('', [Validators.required]),
    description: new FormControl('', [
      Validators.required,
      Validators.maxLength(100),
    ]),
  });

  onSubmit() {
    if (this.formGroup.valid) {
      this.onSubmitEvent.emit(this.createVehicle());
    } else {
      console.log('Form is invalid');
    }
  }

  createVehicle(): Vehicle {
    const vehicle: Vehicle = {
      id: this.formGroup.value.id,
      name: this.formGroup.value.name,
      price: this.formGroup.value.price,
      description: this.formGroup.value.description,
    };
    return vehicle;
  }

}

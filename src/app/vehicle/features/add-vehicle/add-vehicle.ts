import { Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { VehicleService } from '../../data-access/vehicle.service';
import { Vehicle } from '../../../models/vehicle';
import { InputModule } from '../../../shared/ui/input-module/input-module';
import { Button } from '../../../shared/ui/button/button';
import { FormVehicle } from "../../ui/form-vehicle/form-vehicle";

@Component({
  selector: 'app-add-vehicle',
  imports: [ReactiveFormsModule, FormVehicle],
  templateUrl: './add-vehicle.html',
  styleUrl: './add-vehicle.css',
})
export class AddVehicle implements OnInit {
  private vehicleService = inject(VehicleService);



  ngOnInit(): void {}

  onSubmit(vehicle: Vehicle) {
      this.vehicleService.addVehicle(vehicle).subscribe({
        next: (data) => {
          console.log(data.result + data.message);
        },
        error: (e) => {
          console.log('Error adding vehicle' + e.message);
          console.log(vehicle);
        },
        complete: () => {
          console.log('Vehicle added successfully');
        },
      });
  }
}

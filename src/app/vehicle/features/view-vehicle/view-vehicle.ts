import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterService } from '../../../shared/data-access/router.service';
import { Vehicle } from '../../../models/vehicle';
import { VehicleService } from '../../data-access/vehicle.service';

@Component({
  selector: 'app-view-vehicle',
  imports: [],
  templateUrl: './view-vehicle.html',
  styleUrl: './view-vehicle.css'
})
export class ViewVehicle {

  private routerService = inject(RouterService);
  private vehicleService = inject(VehicleService);
  private route = inject(ActivatedRoute);

  private vehicleId: number = this.routerService.getIdOnUrl(this.route);
  vehicle?: Vehicle;
  error: boolean = false;
  
  ngOnInit(): void {
    if(this.vehicleId){
      this.vehicleService.getVehicleById(this.vehicleId).subscribe({
        next: (data) => {
          console.log(data);
          if(data.isSuccess){
            this.vehicle = data.result as Vehicle;
          }
        },
        error: (err) => {
          console.log(err);
          this.error = true;
        },
        complete: () => {
          console.log('complete');
          this.error = false;
        }
      })
    }
  }

}

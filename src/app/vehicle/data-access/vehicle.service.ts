import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vehicle } from '../../models/vehicle';
import { ApiResponse } from '../../models/apiResponse';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
 
  private API_URL = 'https://localhost:7084/api/Vehicle'

  private http = inject(HttpClient);

  getAllVehicles(): Observable<ApiResponse <Vehicle[] | string> >{
    return this.http.get<ApiResponse<Vehicle[]>>(`${this.API_URL}`)
  }

  addVehicle(vehicle: Vehicle): Observable<ApiResponse<string>>{
    return this.http.post<ApiResponse<string>>(`${this.API_URL}`, vehicle)
  }

  getVehicleById(id: number): Observable<ApiResponse<Vehicle | string>>{
    return this.http.get<ApiResponse<Vehicle>>(`${this.API_URL}/${id}`)
  }
  
}


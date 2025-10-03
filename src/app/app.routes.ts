import { Routes } from '@angular/router';
import { vehicleRoutes } from './vehicle/features/vehicle.routes';
import { testRoutes } from './test/features/test.routes';
import { userRoutes } from './user/features/user.routes';

export const routes: Routes = [

  {
    path: 'vehicle',
    children: vehicleRoutes
  },
  {
    path: 'test',
    children: testRoutes
  },
  {
    path: 'user',
    children: userRoutes
  }
];

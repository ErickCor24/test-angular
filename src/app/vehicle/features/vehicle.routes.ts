import { Component } from "@angular/core";
import { ListVehicle } from "./list-vehicle/list-vehicle";
import { AddVehicle } from "./add-vehicle/add-vehicle";
import { Routes } from "@angular/router";
import { ViewVehicle } from "./view-vehicle/view-vehicle";
import { authGuardGuard } from "../../core/guards/auth-guard-guard";

export const vehicleRoutes: Routes = [
  {
    path: 'list',
    component: ListVehicle,
    canActivate: [authGuardGuard]
  },
  {
    path: 'add',
    component: AddVehicle,
    canActivate: [authGuardGuard]
  },
  {
    path: 'view/:id',
    component: ViewVehicle,
    canActivate: [authGuardGuard]
  }
]
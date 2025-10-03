import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RouterService {

  
  getIdOnUrl = (router: ActivatedRoute): number => {
    return Number(router.snapshot.paramMap.get('id'));
  }

}

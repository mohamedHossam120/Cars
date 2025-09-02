import { Component } from '@angular/core';
import { CarsService } from 'src/services/cars.service';

@Component({
  selector: 'app-all-cars',
  templateUrl: './all-cars.component.html',
  styleUrls: ['./all-cars.component.css']
})
export class AllCarsComponent {
  cars: any[] = [];
  images: string[] = [
    '../../assets/car-card1.png',
    '../../assets/car-card2.png',
    '../../assets/car-card3.png',
    '../../assets/car-card4.png'
  ];
  page: number = 1;
  constructor(private _carsService: CarsService) {
    this._carsService.getCars().subscribe({
      next: (myResponse) => {
        this.cars = myResponse.cars;
      },
      error: (myerror) => {
        console.log(myerror);
      },
      complete: () => {
        console.log('ok');
      }
    })
  }
}

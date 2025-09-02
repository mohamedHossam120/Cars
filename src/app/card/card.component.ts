import { Component } from '@angular/core';
import { CarsService } from 'src/services/cars.service';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})

export class CardComponent {
   cars:any[]=[];
   images: string[] = [
  '../../assets/car-card1.png',
  '../../assets/car-card2.png',
  '../../assets/car-card3.png',
  '../../assets/car-card4.png'
];
   constructor(private _carsService:CarsService){
    this._carsService.getCars().subscribe({
      next:(myResponse)=>{
        this.cars=myResponse.cars
      },
      error:(myerror)=>{
        console.log(myerror);
      },
      complete:()=>{
        console.log('ok');
      }
    })
   }
}

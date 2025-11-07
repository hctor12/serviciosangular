//SIN PROMISE
// import { Component, OnInit } from '@angular/core';
// import { Persona } from '../../models/persona';
// import { ServicePersonas } from '../../services/service-personas';

// @Component({
//   selector: 'app-personasapi',
//   standalone: false,
//   templateUrl: './personasapi.html',
//   styleUrl: './personasapi.css',
// })
// export class Personasapi implements OnInit {
//   public personas!: Array<Persona>;

//   constructor(private _service: ServicePersonas) {}

//   ngOnInit(): void {
//     this._service.getPersonas().subscribe((response) => {
//       console.log('Leyendo...');
//       console.log(response);
//       this.personas = response;
//     });
//   }
// }

//CON PROMISE (Solo cambia lo de dentro de OnInit)
import { Component, OnInit } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../services/service-personas';

@Component({
  selector: 'app-personasapi',
  standalone: false,
  templateUrl: './personasapi.html',
  styleUrl: './personasapi.css',
})
export class Personasapi implements OnInit {
  public personas!: Array<Persona>;

  constructor(private _service: ServicePersonas) {}

  ngOnInit(): void {
    this._service.getPersonasPromise().then((response) => {
      console.log('Leyendo...');
      this.personas = response;
    });
  }
}

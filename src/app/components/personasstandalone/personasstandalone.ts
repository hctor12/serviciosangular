import { Component } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../services/service-personas';

@Component({
  selector: 'app-personasstandalone',
  standalone: true,
  templateUrl: './personasstandalone.html',
  styleUrl: './personasstandalone.css',
  providers: [ServicePersonas],
})
export class Personasstandalone {
  public personas!: Array<Persona>;

  constructor(private _service: ServicePersonas) {}

  ngOnInit(): void {
    this._service.getPersonas().subscribe((response) => {
      console.log('Leyendo...');
      console.log(response);
      this.personas = response;
    });
  }
}

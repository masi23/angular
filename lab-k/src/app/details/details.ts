import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  personId!: string;
  person: Person | null | undefined;

  constructor(private route: ActivatedRoute, private personLsService: PersonLs) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.person = this.personLsService.getPerson(Number(params['id']));
    });
  }
}

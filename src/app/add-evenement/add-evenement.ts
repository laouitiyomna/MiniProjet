import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Genre } from '../model/genre.model';
import { Evenement } from '../model/evenement.model';
import { CommonModule } from '@angular/common';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-add-evenement',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './add-evenement.html'
})
export class AddEvenementComponent implements OnInit {

  evenementForm!: FormGroup;
  genres: Genre[] = [];

  constructor(
    private fb: FormBuilder,
    private evenementService: EvenementService,
    private router: Router
  ) { }

  ngOnInit(): void {

    // Charger les genres depuis l'API
    this.evenementService.listeGenres().subscribe(res => {
      this.genres = res;
    });

    // Construire le formulaire
    this.evenementForm = this.fb.group({
      nomEvenement: ['', [Validators.required, Validators.minLength(3)]],
      lieu: ['', Validators.required],
      dateEvenement: ['', Validators.required],
      organisateur: ['', Validators.required],
      idGenre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  addEvenement() {
    const form = this.evenementForm.value;

    const selectedGenre = this.genres.find(g => g.idGenre == form.idGenre);

    const evenementToAdd: Evenement = {
      nomEvenement: form.nomEvenement,
      lieu: form.lieu,
      dateEvenement: new Date(form.dateEvenement),
      organisateur: form.organisateur,
      Genre: selectedGenre!,
      email: form.email
    };

    // Appel API + navigation
    this.evenementService.ajouterEvenement(evenementToAdd).subscribe(() => {
      this.router.navigate(['evenements']);
    });
  }
}

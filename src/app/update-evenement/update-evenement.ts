import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-update-evenement',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './update-evenement.html',
  styles: [``],
})
export class UpdateEvenementComponent implements OnInit {

  myForm!: FormGroup;
  genres: Genre[] = [];
  currentEvenement!: Evenement;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private evenementService: EvenementService,
    private fb: FormBuilder
  ) {}

  private formatDate(date: Date): string {
    const d = new Date(date);
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;
  }

  ngOnInit(): void {

    // Charger les genres depuis l'API
    this.evenementService.listeGenres().subscribe(gs => {
      this.genres = gs;
    });

    // Récupérer l'ID depuis la route et charger l'événement
    const id = this.activatedRoute.snapshot.params['id'];
    this.evenementService.consulterEvenement(id).subscribe(ev => {
      this.currentEvenement = ev;

      // Création du formulaire avec valeurs initiales
      this.myForm = this.fb.group({
        idEvenement: [ev.idEvenement, [Validators.required, Validators.pattern('^[0-9]*$')]],
        nomEvenement: [ev.nomEvenement, [Validators.required, Validators.minLength(3)]],
        lieu: [ev.lieu, [Validators.required, Validators.minLength(2)]],
        dateEvenement: [this.formatDate(ev.dateEvenement!), Validators.required],
        organisateur: [ev.organisateur, [Validators.required, Validators.minLength(3)]],
        email: [ev.email, [Validators.required, Validators.email]],
        idGenre: [ev.Genre?.idGenre, Validators.required],
      });
    });
  }

  updateEvenement(): void {
    if (this.myForm.invalid) return;

    const formValues = this.myForm.getRawValue();

    // Préparer l'objet mis à jour
    const updatedEvenement: Evenement = {
      idEvenement: formValues.idEvenement,
      nomEvenement: formValues.nomEvenement,
      lieu: formValues.lieu,
      dateEvenement: formValues.dateEvenement,
      organisateur: formValues.organisateur,
      email: formValues.email,
      Genre: this.genres.find(g => g.idGenre === formValues.idGenre)!
    };

    // Envoyer la mise à jour au serveur
    this.evenementService.updateEvenement(updatedEvenement).subscribe(() => {
      console.log('✅ Événement mis à jour avec succès :', updatedEvenement);
      this.router.navigate(['evenements']);
    });
  }
}

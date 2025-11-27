import { Component, OnInit } from '@angular/core';
import { Genre } from '../model/genre.model';
import { EvenementService } from '../services/evenement';
import { CommonModule } from '@angular/common';
import { UpdateGenre } from "../update-genre/update-genre";

@Component({
  selector: 'app-liste-genres',
  standalone: true,
  imports: [CommonModule, UpdateGenre],
  templateUrl: './liste-genres.html',
  styleUrls: ['./liste-genres.css']
})
export class ListeGenres implements OnInit {

  genres: Genre[] = [];
  updatedGen: Genre = { idGenre: 0, nomGenre: '' };
  ajout: boolean = true;

  constructor(private evenementService: EvenementService) { }

  ngOnInit(): void {
    this.chargerGenres();
  }

  // Charger les genres depuis le service
  chargerGenres() {
    this.evenementService.listeGenres().subscribe({
      next: (data: Genre[]) => {
        this.genres = data;
        this.resetForm();
      },
      error: err => console.error("Erreur lors du chargement des genres:", err)
    });
  }

  // Sélectionner un genre pour l'éditer
  selectGenre(gen: Genre) {
    this.updatedGen = { ...gen };
    this.ajout = false;
  }

  // Ajouter ou mettre à jour un genre
  genreUpdated(updated: Genre) {
    if (this.ajout) {
      // Générer un id unique si nécessaire
      updated.idGenre = this.genres.length > 0
        ? Math.max(...this.genres.map(g => g.idGenre)) + 1
        : 1;

      // Ajouter via le service et recharger
      this.evenementService.ajouterGenre(updated).subscribe({
        next: () => this.chargerGenres(),
        error: err => console.error("Erreur lors de l'ajout:", err)
      });
    } else {
      // Mettre à jour via le service et recharger
      this.evenementService.updateGenre(updated).subscribe({
        next: () => this.chargerGenres(),
        error: err => console.error("Erreur lors de la mise à jour:", err)
      });
    }
  }

  // Réinitialiser le formulaire
  resetForm() {
    this.updatedGen = { idGenre: 0, nomGenre: '' };
    this.ajout = true;
  }
}

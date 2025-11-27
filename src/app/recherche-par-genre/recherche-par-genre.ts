import { Component, OnInit } from '@angular/core';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { EvenementService } from '../services/evenement';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recherche-par-genre.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParGenreComponent implements OnInit {

  evenements: Evenement[] = [];
  genres: Genre[] = [];
  IdGenre!: number;

  constructor(
    private evenementService: EvenementService,
    public auth: Auth,
    private router: Router
  ) { }

  ngOnInit(): void {

    // Vérification login
    const loggedIn = this.auth.isloggedIn || localStorage.getItem('isloggedIn') === 'true';
    if (!loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    // Charger les genres depuis l'API
    this.evenementService.listeGenres().subscribe(gs => {
      this.genres = gs;

      if (this.genres.length > 0) {
        this.IdGenre = this.genres[0].idGenre;
        this.onChange();   // Charger les événements de ce genre automatiquement
      }
    });
  }

  onChange() {
    const id = Number(this.IdGenre);
    console.log("Genre sélectionné :", id);

    this.evenementService.listeEvenements().subscribe(events => {
      this.evenements = events.filter(e => e.Genre?.idGenre === id);
      console.log("Événements filtrés :", this.evenements);
    });
  }

  supprimerEvenement(event: Evenement) {
    if (confirm("Etes-vous sûr ?")) {
      this.evenementService.supprimerEvenement(event.idEvenement!).subscribe(() => {
        this.onChange();  // rafraîchir les résultats
      });
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { Evenement } from '../model/evenement.model';
import { EvenementService } from '../services/evenement';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { SearchFilterPipe } from "../search-filter-pipe";
import { Genre } from '../model/genre.model';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [FormsModule, CommonModule, SearchFilterPipe, RouterLink],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./rechercheN.css']
})
export class RechercheParNom implements OnInit {
  evenements: Evenement[] = [];
  allevenements: Evenement[] = [];
  searchTerm: string = '';
  IdGenre!: number;
  genres: Genre[] = [];

  constructor(private evenementService: EvenementService, public auth: Auth, private router: Router) {}

  ngOnInit(): void {
    this.evenementService.listeEvenements().subscribe((events: Evenement[]) => {
      this.allevenements = events;
      this.evenements = [...events];
    });

    this.evenementService.listeGenres().subscribe((g: Genre[]) => {
      this.genres = g;
    });

    const loggedIn = this.auth.isloggedIn || localStorage.getItem('isloggedIn') === 'true';
    if (!loggedIn) {
      this.router.navigate(['/login']);
    }
  }

  onKeyUp(filterText: string) {
    this.evenements = this.allevenements.filter(item =>
      item.nomEvenement?.toLowerCase().includes(filterText.toLowerCase())
    );
  }

  supprimerEvenement(event: Evenement) {
    if (confirm("Etes-vous sûr ?")) {
      this.evenementService.supprimerEvenement(event.idEvenement!).subscribe({
        next: () => {
          // Supprime de la liste locale après succès
          this.allevenements = this.allevenements.filter(e => e.idEvenement !== event.idEvenement);
          this.onChangeGenre();
        },
        error: err => console.error('Erreur suppression', err)
      });
    }
  }

  onChangeGenre() {
    if (this.IdGenre) {
      this.evenements = this.allevenements.filter(e => e.Genre?.idGenre === this.IdGenre);
    } else {
      this.evenements = [...this.allevenements];
    }
  }
}

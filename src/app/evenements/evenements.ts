import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Evenement } from '../model/evenement.model';
import { EvenementService } from '../services/evenement';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-evenements',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterLink],
  templateUrl: './evenements.html',
  styleUrls: ['./evenement.css']
})
export class EvenementsComponent implements OnInit { 
  evenements: Evenement[] = [];

  constructor(
    private evenementService: EvenementService,
    public auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    const loggedIn = this.auth.isloggedIn || localStorage.getItem('isloggedIn') === 'true';
    if (!loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadEvenements();
  }

  loadEvenements() {
    this.evenementService.listeEvenements().subscribe({
      next: (data) => this.evenements = data,
      error: (err) => console.error('Erreur chargement événements', err)
    });
  }

  supprimerEvenement(event: Evenement) {
    if (confirm("Etes-vous sûr ?")) {
      this.evenementService.supprimerEvenement(event.idEvenement!).subscribe({
        next: () => this.loadEvenements(),
        error: (err) => console.error('Erreur suppression', err)
      });
    }
  }
}

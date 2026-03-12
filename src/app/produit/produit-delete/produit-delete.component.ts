import { Component, inject, signal, OnInit } from '@angular/core'; // Core
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; // Navigation & Paramètres
import { ProduitService } from '../../services/produit.service'; // Service

@Component({
  selector: 'app-produit-delete',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './produit-delete.component.html',
  styleUrl: './produit-delete.component.css',
})
export class ProduitDeleteComponent implements OnInit {
  private route = inject(ActivatedRoute); // Le "détecteur" de paramètres d'URL
  private router = inject(Router); // Le "conducteur" pour changer de page
  private produitService = inject(ProduitService);

  idProduit = signal<string | null>(null); // Signal pour stocker l'ID à supprimer

  ngOnInit() {
    // Autopsie du paramètre : on récupère l'id dans l'URL
    const id = this.route.snapshot.paramMap.get('id');
    this.idProduit.set(id);
  }

  confirmerSuppression() {
    const id = this.idProduit();
    if (id) {
      this.produitService.delete(id).subscribe({
        next: () => {
          console.log('Produit autopsié et supprimé !');
          this.router.navigate(['/']); // Retour à la liste
        },
        error: (err) => console.error('Erreur lors de la suppression :', err),
      });
    }
  }
}

import { Component, inject, signal } from '@angular/core'; // Core Angular 19
import { Router, RouterLink } from '@angular/router'; // Navigation
import { FormsModule } from '@angular/forms'; // Template-driven forms
import { ProduitService } from '../../services/produit.service'; // Ton service

@Component({
  selector: 'app-produit-add',
  standalone: true,
  imports: [FormsModule, RouterLink], // Import des outils nécessaires à la vue
  templateUrl: './produit-add.component.html',
  styleUrl: './produit-add.component.css',
})
export class ProduitAddComponent {
  // Injection moderne des dépendances
  private produitService = inject(ProduitService);
  private router = inject(Router);

  // État initial réactif via un Signal unique
  // L'objet correspond exactement aux 'name' de ton HTML
  nouveauProduit = signal({
    designation: '',
    prix: 0,
    quantite: 0,
    description: '',
  });

  // Fonction de traitement
  ajouter() {
    // Autopsie de l'envoi : on extrait la valeur du signal avec ()
    const donnees = this.nouveauProduit();

    console.log('Données prêtes pour le backend :', donnees); // Vérification debug

    this.produitService.create(donnees).subscribe({
      next: () => {
        console.log('Succès !');
        this.router.navigate(['/']); // Retour au bercail (la liste)
      },
      error: (err) => console.error("Échec de l'autopsie backend :", err),
    });
  }
}

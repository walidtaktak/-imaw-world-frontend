import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProduitService, Produit } from '../services/produit.service'; // On importe l'interface aussi

@Component({
  selector: 'app-produit',
  standalone: true,
  imports: [RouterLink], // ajouter/modifier pour relier ses bouton
  templateUrl: './produit.component.html',
  styleUrl: './produit.component.css',
})
export class ProduitComponent implements OnInit {
  private produitService = inject(ProduitService);

  // Signal de angular 19
  produits = signal<Produit[]>([]);

  ngOnInit() {
    this.chargerProduits();
  }

  chargerProduits() {
    this.produitService.getAll().subscribe({
      next: (data) => this.produits.set(data), // On remplit le signal
      error: (err) => console.error('Autopsie : Échec du chargement', err),
    });
  }
}

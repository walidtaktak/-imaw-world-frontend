import { inject, Injectable } from '@angular/core'; // Core Angular 19
import { HttpClient } from '@angular/common/http'; // Le client HTTP
import { Observable } from 'rxjs'; // Pour la gestion des flux asynchrones

// Définition de la structure d'un produit pour le typage
export interface Produit {
  id?: string;
  designation: string;
  prix: number;
  quantite: number;
  description: string;
}

@Injectable({
  providedIn: 'root', // Disponible dans toute l'application
})
export class ProduitService {
  private http = inject(HttpClient); // Injection moderne sans constructeur
  private readonly API_URL = 'http://localhost:8080/api/produits'; // URL de ton backend

  // Récupérer tous les produits
  getAll(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.API_URL); // Appel GET typé
  }

  // Récupérer un seul produit par son ID (utilisé pour Edit et Delete)
  getById(id: string): Observable<Produit> {
    return this.http.get<Produit>(`${this.API_URL}/${id}`); // Template literal pour l'URL
  }

  // Créer un nouveau produit
  create(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.API_URL, produit); // Envoi des données en POST
  }

  // Mettre à jour un produit existant
  update(id: string, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.API_URL}/${id}`, produit); // Mise à jour via PUT
  }

  // Supprimer un produit
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`); // Suppression physique
  }
}

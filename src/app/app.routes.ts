import { Routes } from '@angular/router';
import { ProduitComponent } from './produit/produit.component';
import { ProduitAddComponent } from './produit/produit-add/produit-add.component';
import { ProduitDeleteComponent } from './produit/produit-delete/produit-delete.component';
import { ProduitEditComponent } from './produit/produit-edit/produit-edit.component';

export const routes: Routes = [
  { path: '', component: ProduitComponent },
  { path: 'ajouter', component: ProduitAddComponent },
  { path: 'supprimer/:id', component: ProduitDeleteComponent },
  { path: 'modifier/:id', component: ProduitEditComponent },
];

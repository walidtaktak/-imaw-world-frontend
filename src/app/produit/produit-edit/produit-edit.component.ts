import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produit-edit',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './produit-edit.component.html',
  styleUrl: './produit-edit.component.css',
})
export class ProduitEditComponent {}

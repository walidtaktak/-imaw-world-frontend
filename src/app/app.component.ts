import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenubarModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor(private router: Router) {}

  items: MenuItem[] = [
    {
      label: 'Stock',
      icon: 'pi pi-shop',
      command: () => this.router.navigate(['/']),
    },
    {
      label: 'Ajouter',
      icon: 'pi pi-plus-circle',
      command: () => this.router.navigate(['/ajouter']),
    },
  ];
}

import { Component, OnInit } from '@angular/core';
import { MenuItem } from '../../models/menu-item-models';


@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu implements OnInit {
  //Preparation d'un tableaux de lens vide pour l'insant 
  tableauLiens: any = [];

  // Utilisation de ngOnInit grâce a l'implementation de OnInit
  // NgOnInit est une fonction qui se lance des que les composant est cree pa Angular
  ngOnInit(): void {
    //Instanciation des liens de menu sur la base du modele
    let lien1 = new MenuItem(1,"/", "Acceuil");
    let lien2 = new MenuItem(2, "#", "Decouvrir");
    let lien3 = new MenuItem(3, "#", "Qui sommes-nous ?");
    //Ajout des MeniItems cree dans le tableau
    this.tableauLiens.push(lien1);
    this.tableauLiens.push(lien2);
    this.tableauLiens.push(lien3);
  }
}

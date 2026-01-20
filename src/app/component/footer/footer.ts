import { Component, OnInit } from '@angular/core';
import { FooterItem } from '../../models/footer-item-models';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer implements OnInit {
    //Preparation d'un tableaux de lens vide pour l'insant 
    tableauLiens1: any = [];
    tableauLiens2: any = [];
  
    // Utilisation de ngOnInit grâce a l'implementation de OnInit
    // NgOnInit est une fonction qui se lance des que les composant est cree pa Angular
    ngOnInit(): void {
      //Instanciation des liens de menu sur la base du modele
      let lien1 = new FooterItem(1,"/", "Acceuil");
      let lien2 = new FooterItem(2, "#", "Decouvrir");
      let lien3 = new FooterItem(3, "#", "Qui sommes-nous ?");
      //Ajout des MeniItems cree dans le tableau
      this.tableauLiens1.push(lien1);
      this.tableauLiens1.push(lien2);
      this.tableauLiens1.push(lien3);

      let lien4 = new FooterItem(1,"/", "Mention Legale");
      let lien5 = new FooterItem(2, "#", "Cookies");
      let lien6 = new FooterItem(3, "#", "CGV");
      //Ajout des MeniItems cree dans le tableau
      this.tableauLiens2.push(lien4);
      this.tableauLiens2.push(lien5);
      this.tableauLiens2.push(lien6);
}
}

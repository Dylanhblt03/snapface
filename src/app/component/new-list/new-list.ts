import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewList } from '../../models/new-list-models';


@Component({
  selector: 'app-new-list',
  imports: [CommonModule],
  templateUrl: './new-list.html',
  styleUrl: './new-list.scss',
})
export class NewListComponent implements OnInit{
  newLists: NewList[] = [];
  
  ngOnInit(): void {
    let rando1 = new NewList(
      1,
      "Tour du lac",
      "Tour du lac",
      "Le lac de Nancy est un lac magnifique pour une rando en famille",
      "19.5 km",
      "Amateur (Parfait pour les famille)",
      "https://cdn.pixabay.com/photo/2019/08/23/12/02/lake-4425606_1280.jpg"
    );
    let rando2 = new NewList(
      2,
      "Dessert de Gobi",
      "Dessert de Gobi",
      "Une grande balade a travers le territoires des anciens indien",
      "98.5 km",
      "Pour les durs",
      "https://cdn.pixabay.com/photo/2022/04/29/08/50/desert-7162926_1280.jpg"
    );
    let rando3 = new NewList(
      3,
      "Rando en Ecosse",
      "Rando en Ecosse",
      "Une grande balade a travers l'Ecosse sauvage mais facinant",
      "60 km",
      "Pour les bon niveaux ",
      "https://cdn.pixabay.com/photo/2020/08/09/12/07/man-5475371_1280.jpg"
    );
    let rando4 = new NewList(
      4,
      "Dessert de Gobi",
      "Dessert de Gobi",
      "Une grande balade a travers le territoires des anciens indien",
      "10 km",
      "Pour les enfants",
      "https://media.istockphoto.com/id/1305177948/fr/photo/famille-avec-de-jeunes-enfants-marchant-%C3%A0-lext%C3%A9rieur-dans-la-nature-d%C3%A9t%C3%A9-marchant-dans-les.jpg?s=2048x2048&w=is&k=20&c=50-X_Rq3dt9z3lFXTnN2XTVhEPv6U62T7lFhkA_BjpI="
    );
    this.newLists.push(rando1, rando2, rando3, rando4);
  }
  
}

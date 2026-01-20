export class NewList {

id: number;
title: string;
nom: string;
description: string;
distance: string;
difficulte: string;
imageUrl: string;

constructor(id: number, title: string, nom:string, description: string, distance:string, difficulte:string, imageUrl: string) {
    this.id = id;
    this.title = title;
    this.nom = nom;
    this.description = description;
    this.distance = distance;
    this.difficulte = difficulte;
    this.imageUrl = imageUrl;
}

}
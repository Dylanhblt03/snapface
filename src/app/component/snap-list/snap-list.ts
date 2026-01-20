import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../face-snap/face-snap';
import { FaceSnapModel } from '../../models/face-snap-models';

@Component({
  selector: 'app-snap-list',
  imports: [FaceSnap],
  templateUrl: './snap-list.html',
  styleUrl: './snap-list.scss',
})
export class SnapList implements OnInit {
  faceSnaps: FaceSnapModel[] = [];

  ngOnInit(): void {
    let snap1 = new FaceSnapModel(
      1,
      'Ma plus belles randos',
      'Depuis petit j\'aime me balader et je voulais vous faire decouvrir les joie de la rando avec ma famille',
      new Date(),
      112,
      'https://cdn.pixabay.com/photo/2019/07/22/16/13/children-4355469_1280.jpg'
    );
    let snap2 = new FaceSnapModel(
      2,
      'Festival de rock',
      'Je vous presente mon groupe de rock prefere que j\'ai decouvert lors d\'un festival cet ete',
      new Date(),
      145,
      'https://cdn.pixabay.com/photo/2018/06/10/11/38/festival-3466251_1280.jpg'
    );
    let snap3 = new FaceSnapModel(
      3,
      'La plus belle ville',
      'Voici une photo de la plus belle ville que j\'ai visite cette annee en vacances',
      new Date(),
      368,
      'https://cdn.pixabay.com/photo/2023/04/20/11/55/village-7939562_1280.jpg'
    );
    let snap4 = new FaceSnapModel(
      4,
      'La route qui glisse',
      'J\'ai peiner rentrer je vous le dit',
      new Date(),
      666,
      'https://cdn.pixabay.com/photo/2016/03/26/22/34/snow-1281636_1280.jpg'
    );
    
    this.faceSnaps.push(snap1, snap2, snap3, snap4);
  }
}

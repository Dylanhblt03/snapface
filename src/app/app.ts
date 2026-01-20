import { Component, OnInit, signal } from '@angular/core';
import { Menu } from './component/menu/menu';
import { Footer } from "./component/footer/footer";
import { SnapList } from './component/snap-list/snap-list';
import { NewListComponent } from "./component/new-list/new-list";


@Component({
  selector: 'app-root',
  imports: [Menu, Footer, SnapList, NewListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
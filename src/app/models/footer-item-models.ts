export class FooterItem {
    //Proprietes
    id: number;
    lien: string;
    libelle: string;

    //Methodes
    constructor( id: number, lien: string, libelle:string) {
        this.id = id;
        this.lien = lien;
        this.libelle = libelle;
    }
}
export class FaceSnapModel {

id: number;
title: string;
description: string;
createdAt: Date;
snaps: number;
imageUrl: string;
hasSnapped: boolean;

constructor(id: number, title: string, description: string, createdAt: Date, snaps: number, imageUrl: string) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.createdAt = createdAt;
    this.snaps = snaps;
    this.imageUrl = imageUrl;
    this.hasSnapped = false;
}

}
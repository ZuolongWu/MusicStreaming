import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SongPlayer } from "./component/song-player/song-player";
import { Header } from "./headers/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}

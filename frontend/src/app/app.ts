import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SongPlayer } from "./component/song-player/song-player";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}

import { Component } from '@angular/core';
import { SongPlayer } from '../../component/song-player/song-player';

@Component({
  selector: 'app-home',
  imports: [SongPlayer],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}

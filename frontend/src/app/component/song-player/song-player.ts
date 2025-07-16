import { Component, OnInit } from '@angular/core';
import AudioManager from 'ryan-music-player';
import { FormsModule } from '@angular/forms';
import { FileService } from '../../services/file-service';
import { DbService } from '../../services/db-service';
import { MusicItem } from '../../module/types.type';

@Component({
  selector: 'app-song-player',
  imports: [FormsModule],
  templateUrl: './song-player.html',
  styleUrl: './song-player.scss'
})
export class SongPlayer implements OnInit{
  audioManager: AudioManager;
  volume: number;
  files: MusicItem[] = [];

  constructor(private fileService: FileService, private dbService: DbService){
    this.audioManager = new AudioManager([]);
    this.volume=0.1;
    this.audioManager.setVolume(this.volume)
    dbService.getMusic().subscribe((result: MusicItem[]) => {
      this.files = result;
    })
  }
  
  playSong(songName: string){
    this.audioManager = new AudioManager([this.fileService.getPathForName(songName)])
  }
  ngOnInit(){
  }
  playAudio() {
    this.audioManager.play();
  }

  pauseAudio() {
    this.audioManager.pause();
  }

  stopAudio() {
    this.audioManager.stop();
  }

  setVolume(volume:number) {
    this.audioManager.setVolume(volume);
 
  }
  toggleShuffle() {
    this.audioManager.toggleShuffle();
  }

  nextTrack() {
    this.audioManager.nextTrack();  }

  previousTrack() {
    this.audioManager.previousTrack();
  }

}

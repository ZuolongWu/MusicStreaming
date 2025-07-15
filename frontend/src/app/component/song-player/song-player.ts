import { Component, OnInit } from '@angular/core';
import AudioManager from 'ryan-music-player';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-song-player',
  imports: [FormsModule],
  templateUrl: './song-player.html',
  styleUrl: './song-player.scss'
})
export class SongPlayer implements OnInit{
  audioManager: AudioManager;
  volume: number;

  constructor(){
    this.audioManager = new AudioManager(['http://localhost:8080/Aimee%20Carty-%20Never%20Met%20at%20All%20(Official%20Video).mp3']);
    this.volume=0.1;
    this.audioManager.setVolume(this.volume)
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

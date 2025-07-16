import { HttpClient, HttpEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { MusicItem } from '../module/types.type';

@Injectable({
  providedIn: 'root'
})
export class DbService {
  private server = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  // define function to get
  getMusic():Observable<MusicItem[]> {
    let data = this.http.get<MusicItem[]>(`${this.server}/music`)
    return data
  }

  // define function to upload
  async postMusic(artist:string, song:string):Promise<string> {
    let dict = {name_of_song:song, artist:artist}
    let header = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Access-Control-Allow-Headers': 'Content-Type',}

    let request = this.http.post<MusicItem>(
      `${this.server}/music`, 
      JSON.stringify(dict), 
      {headers:header});
    let data = await firstValueFrom(request)
    return data.id
  }

  // define function to delete
  async deleteMusic(id:string){
    // console.log(`${this.server}/music/${id}`)
    let request = this.http.delete(`${this.server}/music/${id}`)
    let data = await firstValueFrom(request)
    console.log(data)
  }

}

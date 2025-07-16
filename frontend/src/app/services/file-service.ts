import { HttpClient, HttpEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileService {
  private server = 'http://localhost:8080';
  private interface = 'http://localhost:8079';

  constructor(private http: HttpClient) {}

  // define function to upload files
  upload(formData:FormData): Observable<HttpEvent<string[]>> {
    return this.http.post<string[]>(`${this.server}/file/upload`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }

  // define function to download files
  download(filename:string): Observable<HttpEvent<Blob>> {
    return this.http.get(`${this.server}/file/download/${filename}.mp3`, {
      reportProgress: true,
      observe: 'events',
      responseType: 'blob'
    });
  }

  // define function to delete files
  async delete(filename:string): Promise<string> {
    console.log(`${this.server}/file/delete/${filename}.mp3`)
    let resp = this.http.delete<string>(`${this.server}/file/delete/${filename}.mp3`);
    let data = await firstValueFrom(resp)
    console.log(data)
    return data
  }


  getPathForName(name: string): string{
    return `${this.interface}/${name}.mp3`
  }
  
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable()
export class AnnotationService {
  private api = 'http://localhost:5000/api/annotations';
  private socket: Socket;

  constructor(private http: HttpClient) {
    this.socket = io('http://localhost:5000');
  }

  joinVideo(videoId: string) {
    this.socket.emit('join:video', videoId);
  }
  leaveVideo(videoId: string) {
    this.socket.emit('leave:video', videoId);
  }

  onCreated() {
    return new Observable(observer => {
      this.socket.on('annotation:created', (data: any) => observer.next(data));
    });
  }

  fetch(videoId: string) {
    return this.http.get(this.api + '/' + encodeURIComponent(videoId));
  }

  create(payload: any) {
    return this.http.post(this.api, payload);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PostComponent } from '../components/post/post';
import { Post } from '../Post';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = `${environment.apiUrl}/posts`;

  constructor(private http: HttpClient) {}
  getPosts(): Observable<Post[]> {
    // Get all posts
    return this.http.get<Post[]>(this.apiUrl);
  }

  deletePost(id: number): Observable<Post> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<Post>(url);
  }
  addPost(post: any): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, post);
  }

  editPost(id: number, post: any): Observable<Post> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<Post>(url, post);
  }
}

import { Component, Input, OnInit } from '@angular/core';
import { PostService } from '../../services/post';
import { Post } from '../../Post'; // MODEL
import {PostComponent} from '../post/post';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [PostComponent],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  posts: Post[] = [];

  @Input() colClass: any;

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
      },
      error: (err) => console.error(err),
    });
  }

  deletePost(post:any) {
    this.postService.deletePost(post.id).subscribe(()=> this.posts = this.posts.filter(
      (p:any) => p.id != post.id
    ));
  }
}

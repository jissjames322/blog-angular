import { Component } from '@angular/core';
import {Posts} from '../posts/posts'
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-blog',
  standalone: true, // <-- REQUIRED

  imports: [Posts, RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {}

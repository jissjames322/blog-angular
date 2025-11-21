import { Component, Input, Output } from '@angular/core';
import { PostService } from '../../services/post';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventEmitter } from '@angular/core';
import { Post } from '../../Post';

@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-post.html',
  styleUrls: ['./edit-post.css'],
})
export class EditPost {
  @Input() post: any;

  posts: Post[] = [];

  title: any;
  content: any;
  id!: number; // <-- store post id
  @Output() onUpdatePost: EventEmitter<any> = new EventEmitter();

  constructor(
    private postService: PostService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.id = Number(this.route.snapshot.paramMap.get('id')); // <-- get ID
  }
  onUpdate() {
    this.onUpdatePost.emit(this.post);
  }
  onSubmit() {
    const edited_post = {
      title: this.title,
      content: this.content,
    };

    this.postService.editPost(this.id, edited_post).subscribe(() => {
      this.router.navigate(['/blog']); // redirect after edit
    });
  }
}

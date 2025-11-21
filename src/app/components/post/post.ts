import { Component, Input ,Output} from '@angular/core';
import { PostService } from '../../services/post';
import { EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post',
  imports:[RouterLink],
  standalone: true,
  templateUrl: './post.html',
})
export class PostComponent {
  @Input() post: any;
  @Output() onDeletePost: EventEmitter<any> = new EventEmitter();

  constructor(private postService: PostService) {}

  onDelete() {
    this.onDeletePost.emit(this.post);
  }


}

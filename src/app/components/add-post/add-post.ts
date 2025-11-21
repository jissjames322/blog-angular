import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-add-post',
  standalone: true,

  imports: [FormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost {
  title?: any;
  content?: any;

constructor(private postService:PostService){

}


  onSubmit() {
    const new_post={
      title:this.title,
      content:this.content
    }
    this.postService.addPost(new_post).subscribe();
  }
}

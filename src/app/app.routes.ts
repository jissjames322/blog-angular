import { Routes } from '@angular/router';
import { Blog } from './components/blog/blog';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { AddPost } from './components/add-post/add-post';
import { EditPost } from './components/edit-post/edit-post';
export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'blog',
    component: Blog,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'blog/create',
    component: AddPost,
  },
  {
    path: 'blog/edit/:id',
    component: EditPost,
  },
];

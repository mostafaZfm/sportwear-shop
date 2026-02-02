import { Routes } from '@angular/router';
import {HomeComponent} from './components/pages/home-component/home-component';
import {ProductComponent} from './components/pages/product-component/product-component';
import {ProductDetailComponent} from './components/pages/product-detail-component/product-detail-component';
import {CartComponent} from './components/pages/cart-component/cart-component';
import {LoginComponent} from './components/pages/login-component/login-component';
import {RegisterComponent} from './components/pages/register-component/register-component';
import {ContactComponent} from './components/pages/contact-component/contact-component';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path:'products', component:ProductComponent},
  {path:'products/:id', component:ProductDetailComponent},
  {path:'cart', component:CartComponent},
  {path:'login', component:LoginComponent},
  {path:'register', component:RegisterComponent},
  {path:'contact', component:ContactComponent},
  {path: '**', redirectTo:''},


];

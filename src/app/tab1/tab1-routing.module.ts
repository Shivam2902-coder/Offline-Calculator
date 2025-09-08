import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Tab1Page } from './tab1.page';
import { ProductsComponent } from './Products/products.page';
import { MembersComponent } from './Members/members.page';
import { QuotesComponent } from './quotes/quotes.page';
import { SuccessfulComponent } from './Successful/successful.page';
import { LoginComponent } from './Login/login.page';


const routes: Routes = [
  {
    path: '',
    component: QuotesComponent,
  },
  { 
    path: 'login',
    component:LoginComponent
 },

  { 
     path: 'members',
     component:MembersComponent
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'quotes',
    component: QuotesComponent,
  },
  {
    path: 'successful',
    component: SuccessfulComponent,
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Tab1PageRoutingModule {}

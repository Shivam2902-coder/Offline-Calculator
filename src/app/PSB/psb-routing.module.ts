import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PsbComponent } from './psb.page';

const routes: Routes = [
  {
    path: '',
    component: PsbComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class PsbPageRoutingModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoveragesComponent } from './coverages.page';

const routes: Routes = [
  {
    path: '',
    component: CoveragesComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class CoveragesPageRoutingModule {}

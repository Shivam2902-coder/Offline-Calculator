import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AxisComponent } from './axis.page';

const routes: Routes = [
  {
    path: '',
    component: AxisComponent,
  },


  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class ActivonePageRoutingModule {}

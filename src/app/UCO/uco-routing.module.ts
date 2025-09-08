import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UcoComponent } from './uco.page';

const routes: Routes = [
  {
    path: '',
    component: UcoComponent,
  },


  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class ActivonePageRoutingModule {}

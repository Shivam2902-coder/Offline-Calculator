import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActiveOneComponent } from './activeone.page';

const routes: Routes = [
  {
    path: '',
    component: ActiveOneComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class ActivonePageRoutingModule {}

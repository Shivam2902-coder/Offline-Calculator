import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActiveOneVipComponent } from './activeonevip.page';

const routes: Routes = [
  {
    path: '',
    component: ActiveOneVipComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class ActivonevipPageRoutingModule {}

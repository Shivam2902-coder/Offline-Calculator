import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HflComponent } from './hfl.page';

const routes: Routes = [
  {
    path: '',
    component: HflComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class HflPageRoutingModule {}

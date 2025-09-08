import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './tab1/Login/login.page';
import { QuotesComponent } from './tab1/quotes/quotes.page';
import { SplashComponent } from './Splash/splash.page';
import { ProductsComponent } from './tab1/Products/products.page';
import { CoveragesComponent } from './Coverages/coverages.page';
import { ActiveOneComponent } from './Active_one/activeone.page';
import { ActiveOneVipComponent } from './Active_one_VIP/activeonevip.page';
import { redirectComponent } from './tab1/Variants/variants/variants.component';
import { UcoComponent } from './UCO/uco.page';


const routes: Routes = [
  {
    path: '',
     component:SplashComponent
  },
    {
    path: 'login',
    component:LoginComponent
  },

  {
    path: 'redirect',
    component:redirectComponent
  },
  {
    path: 'coverages',
    loadChildren: () => import('./Coverages/coverages.module').then(m => m.CoveragePageModule)
  },
  {
    path: 'activeonevip',
    loadChildren: () => import('./Active_one_VIP/activonevip.module').then(m => m.ActivonevipPageModule)
  },
  {
    path: 'activeone',
    loadChildren: () => import('./Active_one/activone.module').then(m => m.ActiveonePageModule)
  },
  {
    path: 'uco',
    loadChildren: () => import('./UCO/uco.module').then(m => m.UcoPageModule)
  },
  {
    path: 'axis',
    loadChildren: () => import('./Axis/axis.module').then(m => m.AxisPageModule)
  },

  {
    path: 'psb',
    loadChildren: () => import('./PSB/psb.module').then(m => m.PsbPageModule)
  },
  {
    path: 'hfl',
    loadChildren: () => import('./HFL/hfl.module').then(m => m.HflPageModule)
  },


  {
    path: 'redirectURICallback',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },

  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

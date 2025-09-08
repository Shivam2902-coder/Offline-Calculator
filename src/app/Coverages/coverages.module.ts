import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoveragesComponent } from './coverages.page';
import { CoveragesPageRoutingModule } from './coverages-routing.module';
import { NgxLoadingModule } from 'ngx-loading';
import { NgxPaginationModule } from 'ngx-pagination';
import { IonicStorageModule } from '@ionic/storage-angular';


@NgModule({
  imports: [
    CommonModule,
    FormsModule, ReactiveFormsModule,NgxPaginationModule,
     IonicModule.forRoot(),
     NgxLoadingModule.forRoot({}), IonicStorageModule.forRoot(),
    CoveragesPageRoutingModule
  ],
  declarations: [CoveragesComponent]
})
export class CoveragePageModule {}

import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxLoadingModule } from 'ngx-loading';
import { NgxPaginationModule } from 'ngx-pagination';
import { IonicStorageModule } from '@ionic/storage-angular';
import { ActivonePageRoutingModule } from './axis-routing.module';
import { AxisComponent } from './axis.page';


@NgModule({
  
  imports: [
    CommonModule,
    FormsModule, ReactiveFormsModule,NgxPaginationModule,
     IonicModule.forRoot(),
     NgxLoadingModule.forRoot({}), IonicStorageModule.forRoot(),
    ActivonePageRoutingModule
  ],
  declarations: [AxisComponent]
})
export class AxisPageModule {}

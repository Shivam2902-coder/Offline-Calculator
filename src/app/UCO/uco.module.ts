import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxLoadingModule } from 'ngx-loading';
import { NgxPaginationModule } from 'ngx-pagination';
import { IonicStorageModule } from '@ionic/storage-angular';
import { ActivonePageRoutingModule } from './uco-routing.module';
import { UcoComponent } from './uco.page';


@NgModule({
  
  imports: [
    CommonModule,
    FormsModule, ReactiveFormsModule,NgxPaginationModule,
     IonicModule.forRoot(),
     NgxLoadingModule.forRoot({}), IonicStorageModule.forRoot(),
    ActivonePageRoutingModule
  ],
  declarations: [UcoComponent]
})
export class UcoPageModule {}

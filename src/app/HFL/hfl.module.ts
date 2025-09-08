import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxLoadingModule } from 'ngx-loading';
import { NgxPaginationModule } from 'ngx-pagination';
import { IonicStorageModule } from '@ionic/storage-angular';
import { HflComponent } from './hfl.page';
import { HflPageRoutingModule } from './hfl-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule, ReactiveFormsModule,NgxPaginationModule,
     IonicModule.forRoot(),
     NgxLoadingModule.forRoot({}), IonicStorageModule.forRoot(),
    HflPageRoutingModule
  ],
  declarations: [HflComponent]
})
export class HflPageModule {}

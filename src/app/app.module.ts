import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './tab1/Login/login.page';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TabsPageModule } from './tabs/tabs.module'
import { MembersComponent } from './tab1/Members/members.page';
import { IonicStorageModule } from '@ionic/storage-angular';
import { QuotesComponent } from './tab1/quotes/quotes.page';
import { SuccessfulComponent } from './tab1/Successful/successful.page';
// import { PDFGenerator } from '@ionic-native/pdf-generator/ngx';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AutoFocus } from './services/autofocus.directive';
import { HttpClientModule } from '@angular/common/http';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';
import { NgxLoadingModule } from 'ngx-loading';
import {NgxPaginationModule} from 'ngx-pagination';
import { Market } from '@ionic-native/market/ngx';
import { SplashComponent } from './Splash/splash.page';
import { CoveragesComponent } from './Coverages/coverages.page';
import { ActiveOneComponent } from './Active_one/activeone.page';
import { ActiveOneVipComponent } from './Active_one_VIP/activeonevip.page';
import { redirectComponent } from './tab1/Variants/variants/variants.component';
import { ProductsComponent } from './tab1/Products/products.page';
import { CoveragePageModule } from './Coverages/coverages.module';
import { DataService } from './services/activehealth/data.service';


@NgModule({
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],

  declarations: [AppComponent, LoginComponent, redirectComponent, MembersComponent, QuotesComponent,
      SuccessfulComponent,LoginComponent,
     SplashComponent,ProductsComponent,AutoFocus],

  imports: [BrowserModule,HttpClientModule, FormsModule, ReactiveFormsModule,NgxPaginationModule,
     IonicModule.forRoot(),
     NgxLoadingModule.forRoot({}),
      AppRoutingModule, TabsPageModule,CoveragePageModule, IonicStorageModule.forRoot()],

  providers: [
   Market,
   InAppBrowser,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule { }

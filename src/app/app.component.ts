import { Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { register } from 'swiper/element/bundle';
import { NgxLoadingModule } from 'ngx-loading';
import { BehaviorSubject } from 'rxjs';
import { ComponentService } from './services/component.service';
import { StateService } from './services/state.service';
import { SplashScreen } from '@capacitor/splash-screen';

register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
data:any;
public loading=false;
  constructor(private router: Router, private state :StateService,private _ngZone:NgZone,private componentService:ComponentService) {
    this.initApp();
    if(!state.appopenloading){
      // this.loading=true;
      setTimeout(()=>{
       this.loading=false;
      },3000)
   this.state.appopenloading=true;
    }
    // this.setSplash()
  }

  async setSplash(){

await SplashScreen.hide();

await SplashScreen.show({
  showDuration: 5000,
  autoHide: true,
  
});
  }

  initApp() {
// 
    App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
      
      const searchParams = new URLSearchParams(event.url);
      let str = searchParams.get('code');
      console.log('str--- '+str)
      if(str.length>10){
        localStorage.setItem('refresh','false');
        localStorage.setItem('uri',event.url);
        localStorage.setItem('callback','true');
        this.router.navigateByUrl('tabs/tab1/quotes');
        localStorage.setItem('redirectuser','false');

      }else{
        this.router.navigateByUrl('tabs/tab1/login');
        this.state.loginfailed=true;
        setTimeout(()=>{
          this.state.loginfailed=false;

        },5000)
      }
  

  });
  }


}

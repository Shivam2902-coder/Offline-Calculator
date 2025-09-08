import { Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import * as CryptoJS from 'crypto-js';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CapacitorHttp, HttpResponse, PluginListenerHandle } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { InAppBrowser } from '@ionic-native/in-app-browser/ngx';
import { Platform } from '@ionic/angular';
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { StateService } from 'src/app/services/state.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-splash',
  templateUrl: 'splash.page.html',
  styleUrls: ['splash.page.scss']
})

export class SplashComponent {

  showloader: boolean = true;
  public loginForm: FormGroup;
  otp: boolean = false;
  IMDCode: any = '';
  otpcode: any = '';
  imdcodeerror: boolean = false;
  otperror: boolean = false;
  loginstatus: any = '';
  loginvar: any = '';
  key = CryptoJS.enc.Utf8.parse('5412364561234567');
  iv = CryptoJS.enc.Utf8.parse('5412364561234567');
  click:boolean=false;
  showloading:boolean=false;
url:any;
url2:any;
data:any;
data2:any;
  sliderimgarr: any;
  platformarray=[];
  platformtype='';

loginfailed:boolean;
  constructor(private router: Router,private state:StateService, private _ngZone:NgZone,  public form: FormBuilder, private http: HttpClient, public platform: Platform, public iab: InAppBrowser) {
    this.platformarray=this.platform.platforms();
    this.platformtype=this.platformarray[0];
this.loginfailed=this.state.loginfailed;
    if (this.state.callback) {
      this.router.navigateByUrl('tabs/tab1/quotes');
    }
    else{
      //  this.signin()
  
    }
    // this.getEvents();
    this.loginForm = this.form.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
    this.time();
    this.url=window.location.href;
   setTimeout(()=>{
    this.url2 =  this.router.url
   },3000)

   this.platform.backButton.subscribeWithPriority(9999,()=>{
    navigator['app'].exitApp();
        })
    
this.setTime()
  }

setTime(){
setTimeout(()=>{
  this.router.navigateByUrl('tabs/tab1/quotes');
},3000)
}



  getOtp(){
    if(this.IMDCode=='hiven28582'){
      this.otp=true;
    }
    else{
      this.imdcodeerror=true;
      setTimeout(()=>{
  this.imdcodeerror=false;
      },3000)
    }
  }
  
  
  proceed(){
    if(this.otpcode=='Abhi@1987'){
      this.otp=false;
      localStorage.setItem('logindone','true');
      localStorage.setItem('callback','true');

      this.router.navigateByUrl('tabs/tab1/quotes');
    this.IMDCode='';
    this.otpcode='';
    var resp2 = 'QDO0fOS2JQEpLDCaL3DDBT34xR7/C0ef2i/CIqaOzE2LJwrnCCO/IzPewY7douP7/SlLwJeZWwOIxtnfpIL1vD7e40llJMExQJI8SUM6rr38adBuy8VYQ9k0AI+M9zQAUExu3+Ji2y5kvfiDuJbYOmBm/M1LSAy9/tiJ4RI1YVH8+WJcBzEdxPn0z9SUxJeT7BDL6b4MVbXC+LfNmxEBFYhPtlUa+WbAev6ONrfvkavRvP67mPvvjKl+yqqKs5O+1QAWJF3ynRvIK7C7LW07MukiGp8FrASmbqm1v0kMaHVkrSJqAcvJ9sfdRnuzdi6sqkpZ5lIxpoK7x/5g6wkv1+Ll9ZrWVSGUFQkw4KPm6+ds/QdW6w/MoBed+YuOt5LHnyBvt58+XlG6bkD9Xbpt736/NSbe8xNRZxL//jKgnf9GuU/AaJawUYnTaB9NWg2SBM+d4uGnAQvcUY/0H/7Qi6xK0cB1gWSvteoWi59qw2uajTcnKoMqO/N5rZahmwei261BQKLYL07sFXAG1QYlFffLUTqLMmtxYt4JN3WASVEDA+SmKUsGT97THVIvVM/C'
    localStorage.setItem('getvalue', resp2);
    localStorage.setItem('staticlogin','true')

    }
    else{
      this.otperror=true;
      setTimeout(()=>{
        this.otperror=false;
      },2000)
    }
    
  }

  getimages(headers:any) : Observable<any>{
    return this.http.get<any>(
      'https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/master/GetAppVersionMaster',{headers}
    )
  }

  decrypt(value: string | CryptoJS.lib.CipherParams) {
    var decrypted = CryptoJS.AES.decrypt(value, this.key, {
      keySize: 128 / 8,
      iv: this.iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });

    return decrypted.toString(CryptoJS.enc.Utf8);
  }


  getEvents(){

    const headers = { 'x-ob-authorization': 'QmFzaWMgQnV5UmVuZXdfUmV2YW1wXzIuMA==', 'x-ob-bypass': '1' }
     this.getimages(headers).subscribe((res:any)=>{
      var resp = res._resp;
      
      localStorage.setItem('images', resp);
      var decrypted = this.decrypt(localStorage.getItem("images"));
      var obj = JSON.parse(decrypted)
      this.state.sliderimgarr=obj.ResponseData.Result[0].carousels;
      if(obj.ResponseData.Result[0].LoginUrl!==undefined){
        this.state.loginurl=obj.ResponseData.Result[0].LoginUrl;

      }
     })


    }

  
  signin() {
    if (this.state.loginurl!=='null') {

        Browser.open({ url: this.state.loginurl }); 
    }
    else{
}
  }



  time() {
    setTimeout(() => {
      this.showloader = false;
      console.log(this.showloader)
    }, 1000);

  }

}



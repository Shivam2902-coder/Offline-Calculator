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
import { Observable, timer } from 'rxjs';
import { ComponentService } from 'src/app/services/component.service';
import { ConfigService } from 'src/app/services/config.service';
@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss']
})

export class LoginComponent {
// 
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
  click: boolean = false;
  showloading: boolean = false;
  appVersion: any = '1.3.33';
  url: any;
  url2: any;
  data: any;
  data2: any;
  sliderimgarr: any;
  platformarray = [];
  platformtype = '';
  clicktologin: boolean = false;
  otppage: boolean = false;
  maskedmobileno: any;
  mobileno:any;

  loginfailed: boolean;
  form: FormGroup<{ type1: FormControl<string>; usercode: FormControl<string>;  mobile : FormControl<string>;   }>;
  otpform: FormGroup<{ otp: FormControl<string>; }>;
  clock: number;

  showResendOTP: boolean = false;
showtimer:boolean=false;

  counter = timer(60, 0);
  input: string;
  usercode:any;
  mobile:any;
  otpinputlength:any=0;

  otpinput:any;
  usercodelength:any=0;
  mobileinputlength:any=0;
  type1:boolean=true;
  type2:boolean=false;
  maxlength=6;
  inputtype:any='';

  codeerror:boolean=false;
  mobileerror:boolean=false;

  mobileretrived:string;
usercodeselected:boolean=false;
  invalidOtp: boolean;
  invalidmobile: boolean;
  invalidusercode:boolean;

  constructor(private router: Router, private state: StateService, public config:ConfigService, private _ngZone: NgZone, private formBuilder: FormBuilder,
    private http: HttpClient, public platform: Platform, public iab: InAppBrowser,public componentService:ComponentService) {
    this.platformarray = this.platform.platforms();
    this.platformtype = this.platformarray[0];
    this.loginfailed = this.state.loginfailed;
    if (localStorage.getItem('logindone')=='true') {
      this.router.navigateByUrl('logo');
    }
    else {
      //  this.signin()
      // 
    }
    this.platform.backButton.subscribeWithPriority(9999, () => {
      navigator['app'].exitApp();
    })

    this.getEvents();
    this.time();
    this.url = window.location.href;
    setTimeout(() => {
      this.url2 = this.router.url
    }, 1000)

    this.platform.backButton.subscribeWithPriority(9999, () => {
      navigator['app'].exitApp();
    })

    this.form = this.formBuilder.group({
      type1: ['usercode', [Validators.required]],
      usercode: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(6)]],
      mobile: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(6)]],

    });
    this.otpform = this.formBuilder.group({
      otp: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(6)]],

    });
    
    localStorage.setItem('IsAgent','NULL')

  }

  ngOnInit() {
  }

  reload(){
    location.reload();
  }


  keyPressNoOnly10(event) {
    var inp = String.fromCharCode(event.keyCode);

    if (/^[0-9]/.test(inp) ) {
this.usercode=this.form.value.usercode;
this.usercodelength=this.usercode.length;
if( this.usercodelength<8){
  return true;
}
   return false; 
  }
    else {
      event.preventDefault();
      return false;
    }
  }

  keyPressNoOnly6(event) {
    var inp = String.fromCharCode(event.keyCode);

    if (true) {
this.mobile=this.form.value.mobile;
this.mobileinputlength=this.mobile.length;
if( this.mobileinputlength<10){
  return true;
}
   return false; 

      return true;
    }

  }


  keyPressNoOnly2(event) {
    var inp = String.fromCharCode(event.keyCode);
    if (/^[0-9]/.test(inp) ) {
      this.otpinput=this.otpform.value.otp;
 this.otpinputlength=this.otpinput.length;
      return true;
    }
    else {
      event.preventDefault();
      return false;
    }
  }

  getFormControl(controlName: string): FormControl {
    return <FormControl>this.form.get(controlName);
  }
  getOtpFormControl(controlName: string): FormControl {
    return <FormControl>this.otpform.get(controlName);
  }

  timer() {
    let countdown = 60;

    let timer = setInterval(() => {
      countdown--;
      this.clock = countdown;
      
      if (countdown === 0) {
        clearInterval(timer);
        this.showResendOTP = true;
        this.showtimer=false;
      }
    }, 1000);
  }

  maskString(input: string, start: number, end: number, maskChar: string = '*'): string {
    return input.substring(0, start) +
      maskChar.repeat(end - start) +
      input.substring(end);
  }


  async requestOtp() {

    this.invalidusercode=false;

    let str = this.maskString(this.form.value.mobile, 2, 8);
    this.maskedmobileno = str;

    // this.form.markAllAsTouched();
    if(this.maxlength==10){
      if(this.form.value.usercode.length<6){
this.codeerror=true;
return;
      };

    }
    if(this.maxlength==6){
      if(this.form.value.mobile.length<10 ){
this.mobileerror=true;
return;
      };

    }

    if (true) {

this.codeerror=false;
this.mobileerror=false;


      let data: any = {

        "mobileNo": this.form.value.mobile,
        "IntermediaryCode": this.form.value.usercode,
      }
      if( this.form.value.usercode==""){
data.IntermediaryCode=null
      }
      if( this.form.value.mobile==""){
        data.mobileNo=null
              }
        
      const options = {

        url:this.config.requestOTP,

        headers: {
          'Content-Type': 'application/json',
        },
        data:{ _data:this.encrypt(data)}
      };

      try {

        const response: HttpResponse = await CapacitorHttp.post(options);
         let res=JSON.parse(this.decrypt(response.data._resp));
           

   
        if(res.ResponseCode==0){
          console.log(res)
          this.invalidusercode=true; 
          
             
               
return;
        }



        if(res.ResponseCode==1){
          localStorage.setItem('IsAgent', res.ResponseData.IsAgent)

          this.mobileretrived=res.ResponseData.Mobile_Phone_No;
          let str = this.maskString(this.mobileretrived, 2, 8);
          this.maskedmobileno = str;
      
        }


      } catch (error) {
        console.error('Error:', error);
      }

    }
    this.showtimer=true;
    this.otppage = true;
    this.showResendOTP = false;
    this.timer();

  }


  async verifyOtp() {
    // this.otpform.markAllAsTouched();

    if (this.otpform.value.otp.length!==0) {

      let data: any = {
        "mobileNo": this.form.value.mobile,
        "otpValue": (this.otpform.value.otp).toString(),
      }
      if(data.mobileNo==""){
        data.mobileNo=this.mobileretrived;
      }
      let encdata = this.encrypt(data);
      let obj = {
        _data: encdata
      }
      let dataforapi: any = JSON.stringify(obj);

      const options = {

        url: this.config.verifyOTP,

        headers: {
          'Content-Type': 'application/json',
        },
        data:{ _data:this.encrypt(data)}
      };

      try {


        const response: HttpResponse = await CapacitorHttp.post(options);
        let res=JSON.parse(this.decrypt(response.data._resp))
        this.componentService.isinfosaved2.next(true);


    
          if(res.ResponseCode==1){
            this.otppage=false;

            localStorage.setItem('redirectuser','true');

            this.otpform.reset();
            this.form.reset();

            localStorage.setItem('redirectuser','false');

          localStorage.setItem('otplogin','true')
          localStorage.setItem('logindone', 'true');
          localStorage.setItem('callback', 'true');
          localStorage.setItem('loggedusermobile', this.mobileretrived);
          localStorage.setItem('getvalue2', this.encrypt(res.ResponseData));

          if(localStorage.getItem('IsAgent')=='N')
          {
            localStorage.setItem('redirectuser','true');
            this.router.navigateByUrl('redirect');    
            return;
          }
          else
          {
           this.router.navigateByUrl('tabs/tab1/quotes');  
           return;
          }
              
      }
      
      if(res.ResponseCode == 0 ){
        this.invalidOtp=true;
        return;
      }
      



      } catch (error) {
        console.error('Error:', error);
      }


    }

  }

resetforms(){
  
}

  getOtp() {
    if (this.IMDCode == 'hiven28582') {
      this.otp = true;
    }
    else {
      this.imdcodeerror = true;
      setTimeout(() => {
        this.imdcodeerror = false;
      }, 3000)
    }
  }



  proceed() {
    if (this.otpcode == 'Abhi@1987') {
      this.otp = false;
      localStorage.setItem('logindone', 'true');
      localStorage.setItem('callback', 'true');

      localStorage.setItem('redirectuser','true');

      this.router.navigateByUrl('tabs/tab1/quotes');
    this.IMDCode='';
    this.otpcode='';
    // var resp2 = 'QDO0fOS2JQEpLDCaL3DDBT34xR7/C0ef2i/CIqaOzE2LJwrnCCO/IzPewY7douP7/SlLwJeZWwOIxtnfpIL1vD7e40llJMExQJI8SUM6rr38adBuy8VYQ9k0AI+M9zQAUExu3+Ji2y5kvfiDuJbYOmBm/M1LSAy9/tiJ4RI1YVH8+WJcBzEdxPn0z9SUxJeT7BDL6b4MVbXC+LfNmxEBFYhPtlUa+WbAev6ONrfvkavRvP67mPvvjKl+yqqKs5O+1QAWJF3ynRvIK7C7LW07MukiGp8FrASmbqm1v0kMaHVkrSJqAcvJ9sfdRnuzdi6sqkpZ5lIxpoK7x/5g6wkv1+Ll9ZrWVSGUFQkw4KPm6+ds/QdW6w/MoBed+YuOt5LHnyBvt58+XlG6bkD9Xbpt736/NSbe8xNRZxL//jKgnf9GuU/AaJawUYnTaB9NWg2SBM+d4uGnAQvcUY/0H/7Qi6xK0cB1gWSvteoWi59qw2uajTcnKoMqO/N5rZahmwei261BQKLYL07sFXAG1QYlFffLUTqLMmtxYt4JN3WASVEDA+SmKUsGT97THVIvVM/C'
    var resp2='PoiVZUhtZBKWVon6q8rxMUQbwKkOWwLOkHyDGUeOyZ0rd9qECpuM/ZERZIy3qliuRwpp3U2GDej/WviycEZpj7hbmmOhOnXdyXUFYzEsJ86xQ+er+JkXMfFM7mVoFDbRHimOWpcFAFXUIojqXimZanO9qJDcFL0jmHxjzbbDvJ3kcf/uSRYHHRWehOGhnsT5joWn448FbYfkW3yRUpy/hKinhl3QqTITPxyvZgfOifAeHGhpDzJ6qMKcEhKTLkY+ZUDi/KAiYYRRKZpUabY5UIcuZiPbotysDVJWB+qJqaQYcv78f27nEYEKPBU+Wg7x/cS8qPAvHiFxGNwfKX62qEx1L+exvYU4pShe33gp3clBlrkwpz+RUqxX0G7H3lcGK9cHERPQ0FTjmEWQQn0hfIQGKKE3NHRtif8tbSqTOdkztfYPntTULuv21cTAmkfOy1RYG3J8srjCOYEuMUJbzh9qsXkVcKKIT3nhww7tKhiF+veffcbh6pgnb8VAPGCejOFDUY8XJ6K6FLy3eGtKhIr49c0Ub50FHKoBnkARQTQ6FZqD4fFOcf1NAWp+oqRq8JUldDc5BlM4Fzjk1CTZLg=='
    localStorage.setItem('getvalue', resp2);
    localStorage.setItem('staticlogin','true')

    }
    else {
      this.otperror = true;
      setTimeout(() => {
        this.otperror = false;
      }, 2000)
    }

  }

  getimages(headers: any): Observable<any> {
    return this.http.get<any>(
      'https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/master/GetAppVersionMaster', { headers }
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

  encrypt(value) {
    var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(JSON.stringify(value)), this.key,
      {
        keySize: 128 / 8,
        iv: this.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

    return encrypted.toString();
  }

  encryptWithoutString(decrypted) {
    var encData = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(decrypted), this.key,
      {
        keySize: 128 / 8,
        iv: this.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

    return encData.toString();
  }


  getEvents() {

    const headers = { 'x-ob-authorization': 'QmFzaWMgQnV5UmVuZXdfUmV2YW1wXzIuMA==', 'x-ob-bypass': '1' }
    this.getimages(headers).subscribe((res: any) => {
      var resp = res._resp;

      localStorage.setItem('images', resp);
      var decrypted = this.decrypt(localStorage.getItem("images"));
      var obj = JSON.parse(decrypted)
      this.state.sliderimgarr = obj.ResponseData.Result[0].carousels;
      if (obj.ResponseData.Result[0].LoginUrl !== undefined) {
        this.state.loginurl = obj.ResponseData.Result[0].LoginUrl;
        this.clicktologin = true;

        this.sliderimgarr = obj.ResponseData.Result[0].carousels
        
        // if (this.platformtype == 'iphone') {
        //   if (this.appVersion !== obj.ResponseData.Result[0].Appversionios) {
        //     let Url = 'http://itunes.apple.com/WebObjects/MZStore.woa/wa/viewSoftware?id=300136119&mt=8'
        //     Browser.open({ url: Url })
        //   }

     }
    }
    )

    }

    becomeAdvisor(){
      let url='https://www.adityabirlacapital.com/healthinsurance/become-an-insurance-advisor?utm_source=on_the_go&utm_medium=login&utm_campaign=on_the_go_login'
      Browser.open({ url: url });

    }
  
  signin() {
    if (this.state.loginurl !== 'null') {

      Browser.open({ url: this.state.loginurl });
    }
    else {
    }
  }



  time() {
    setTimeout(() => {
      this.showloader = false;
      console.log(this.showloader)
    }, 1000);

  }

}



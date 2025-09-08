import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import * as CryptoJS from 'crypto-js';
import { ComponentService } from '../services/component.service';
import { App } from '@capacitor/app';
import { StateService } from '../services/state.service';
import { Platform } from '@ionic/angular';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {

  key = CryptoJS.enc.Utf8.parse('5412364561234567');
  iv = CryptoJS.enc.Utf8.parse('5412364561234567');
imdcode:any;
email:any;
name:any='';
mobile:any;
data4:any;
appversion:any;

  constructor(private router:Router , private platform:Platform, private state:StateService,  private location:Location, private componentService:ComponentService) {
      this.location.subscribe(event => {
        this.router.navigateByUrl('tabs/login');
// this.componentService.isinfosaved.subscribe()
});
this.location.subscribe(event => {
  this.router.navigateByUrl('tabs/login');
});
this.appversion=this.state.appversion;
if(localStorage.getItem('otplogin')=='true')
this.set2();
this.componentService.isinfosaved.subscribe((value:any)=>{
  if(value){
    setTimeout(()=>{
      if(localStorage.getItem('otplogin')!=='true')
       this.set();
       
    },2)
  }
})
this.componentService.isinfosaved2.subscribe((value:any)=>{
  if(value){
    setTimeout(()=>{
      
      if(localStorage.getItem('otplogin')=='true')
       this.set2();
    },2000)
  }
})

setTimeout(()=>{
  if(localStorage.getItem('otplogin')!=='true')
  this.set();
},300)

this.platform.backButton.subscribeWithPriority(9999,()=>{
    navigator['app'].exitApp();
  
      })


}


  set(){
    if(localStorage.getItem('getvalue')!==null){
      var decrypted =this.decrypt(localStorage.getItem("getvalue"));
      var obj = JSON.parse(decrypted)
      this.data4=JSON.parse(obj.ResponseData);
      
      this.imdcode=this.data4?.sAMAccountName;
      this.email=this.data4?.unique_name;
      this.name=this.data4?.unique_name1;
      this.mobile=this.data4?.mobile;
      
      this.state.agentmobile=this.mobile;
      this.state.agentname=this.name;
      localStorage.setItem('agentId',this.state.agentid);
  
    }
    setTimeout(()=>{
      if(this.name==''){
        this.set();
      
      }
      
    },3000)
  }

  set2(){
    if(localStorage.getItem('getvalue2')!==null){
      var decrypted =this.decrypt(localStorage.getItem("getvalue2"));
      var obj = JSON.parse(decrypted)
      this.data4=obj;
      
      this.imdcode=this.data4?.sAMAccountName;
      this.email=this.data4?.unique_name;
      this.name=this.data4?.unique_name1;
      this.mobile=this.data4?.mobile;
      
      this.state.agentmobile=this.mobile;
      this.state.agentname=this.name;
  
    }
    setTimeout(()=>{
      if(this.name==''){
        this.set2();
      }
      
    },3000)
  }

  logout(){

// this.state.callback=false;
// this.state.sellerdetail='';
setTimeout(()=>{
 location.reload();
},2000)

localStorage.setItem('otplogin','false')

localStorage.setItem('infofetched','false')
localStorage.setItem('callback','false');
localStorage.setItem('info','');
localStorage.setItem('staticlogin','false')
     this.router.navigateByUrl('login');
     this.logoutbyapi();
  }

 async logoutbyapi(){

  
  let data: any = {

    "mobileNo": localStorage.getItem('loggedusermobile'),
  }

  const options = {
    url: 'https://www.adityabirlahealth.com/healthinsurance/CalculatorApp/api/agent/LogOut',
    headers: {
      'Content-Type': 'application/json',
    },
    data:{ _data:this.encrypt(data)}
  };

  try {

    const response: HttpResponse = await CapacitorHttp.post(options);
     let logout=this.decrypt(response.data._resp)
    let  mobileno=JSON.parse(logout)


  } catch (error) {
    console.error('Error:', error);
  }

  }



  sendInfo(){
    
    
    let url='https://mtpre.adityabirlahealth.com/healthinsurance/CalculatorApp_UAT/api/Agent/AddAgent';
    let encrypted=this.encrypt(
      {
        'AgentId':'madhav.mekale-v@adityabirlacapital.com',
        'Status':'inActive'
      }
    )
    var myHeaders = new Headers();
    myHeaders.append(  'Content-Type', 'application/json');  
  
    fetch(url, {
      method: 'POST',
       headers:myHeaders,
      body: JSON.stringify(encrypted)
    })
    .then(res=>{
      
       
      let data=res.json();
      
      
    });
  }

  encrypt(value: any) {
    var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(JSON.stringify(value)), this.key,
      {
        keySize: 128 / 8,
        iv: this.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

    return encrypted.toString();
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

  

  
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalService } from '../services/local.service';
import { QuoteService } from '../services/activehealth/quote.service';
import { StateService } from '../services/state.service';
import { ComponentService } from '../services/component.service';
const html2canvas = require('html2canvas');
import { SocialSharing } from '@ionic-native/social-sharing';
const pdfMake = require('pdfmake/build/pdfmake.js');
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'app-axis',
  templateUrl: 'axis.page.html',
  styleUrls: ['axis.page.scss']
})
export class AxisComponent {

  loading: boolean = false;
  formcal: any;

  premium: any = '0.00';
  gst: any = '0.00';
  totalPremium: any = '0.00';

  pdfpremium:any;
  pdfgst:any;
  pdftotalpremium:any;

  citrue: boolean = true;
  showci: boolean = false;
  showcovers: boolean = false;
  pdf: boolean = false;

  emivalue: any;
  pavalue: any;
  hcvalue: any;
  age:any;


  ghivalue: any;
  // emivalue: any;
  // pavalue: any;
  civalue: any;
  ahvalue: any;
  sum:any;

  quote: any;
  quotearray: any[]=[];

  quoteobject: any;

isloading:boolean=false;
imagefile:any;

ageGroupSpan:any;
ageError:boolean=false;

  constructor(private formBuilder: FormBuilder,private quoteService:QuoteService, private componentService:ComponentService, private state: StateService, private router: Router, private localService: LocalService, private quoteservice: QuoteService) {

    this.formcal = this.formBuilder.group({
      dob:new FormControl(""),
      age:new FormControl(""),
      loanAmount: new FormControl(''),
      tenure: new FormControl(['', ]),
      type: new FormControl(""),
      plan: new FormControl(),
      emi: new FormControl(""),
      pa: new FormControl(""),
      hc: new FormControl("1500"),


    });

    this.componentService.quoteselectedchanged.subscribe((change: boolean) => {
      if (change) {
        this.pdf=true;
        // this.setquote();
        // this.next();

        this.isloading=true;
        
        setTimeout(()=>{
          this.canvas2()
        },1000)
       
        setTimeout(()=>{
          this.isloading=false;
          },2000)
            
        this.setpdfquote();
      }
    })
  }

  back() {
    this.router.navigateByUrl('tabs/tab1/products')
  }

  getFormControl(controlName: string): FormControl {
    return <FormControl>this.formcal.get(controlName);
  }

  setAge(){
    var dob = this.formcal.value.age;
    var year = Number(dob.substr(0, 4));
    var month = Number(dob.substr(4, 2)) - 1;
    var day = Number(dob.substr(6, 2));
    var today = new Date();
    var age = today.getFullYear() - year;
    if (today.getMonth() < month || (today.getMonth() == month && today.getDate() < day)) {
      age--;
    }

    // this.formcal.get('age').setValue(age) ;
    this.age=age;

if(age<18 || age>70){
  this.ageError=true;
  setTimeout(()=>{
    this.ageError=false;
  },4000)
}

  }

  setPa(){
    if (this.formcal.value.type == 2) {
      this.formcal.get('pa').setValue('400000')
    } else {
      this.formcal.get('pa').setValue('700000')
    }

  }

  getPremium() {


    let planvalue=this.formcal.value.plan;
    this.formcal.get('emi').setValue(planvalue);

    this.totalPremium = 0;

    if(this.formcal.value.plan==20000){
      if(this.formcal.value.type==1){

        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=320;
          this.pavalue=189;
          this.totalPremium=844;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=640;
          this.pavalue=378;
          this.totalPremium=1688;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=960;
          this.pavalue=567;
          this.totalPremium=2532;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=1280;
          this.pavalue=756;
          this.totalPremium=3376;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=945;
          this.totalPremium=4220;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=945;
          this.totalPremium=4220;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=945;
          this.totalPremium=4220;
        }
      }else{
        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=320;
          this.pavalue=108;
          this.totalPremium=763;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=640;
          this.pavalue=216;
          this.totalPremium=1526;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=960;
          this.pavalue=324;
          this.totalPremium=2289;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=1280;
          this.pavalue=432;
          this.totalPremium=3052;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=540;
          this.totalPremium=3815;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=540;
          this.totalPremium=3815;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=1600;
          this.pavalue=540;
          this.totalPremium=3815;
        }

      }
    }

    if(this.formcal.value.plan==35000){
      if(this.formcal.value.type==1){

        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=560;
          this.pavalue=189;
          this.totalPremium=1084;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=1120;
          this.pavalue=378;
          this.totalPremium=2168;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=1680;
          this.pavalue=567;
          this.totalPremium=3252;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=2240;
          this.pavalue=756;
          this.totalPremium=4336;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=945;
          this.totalPremium=5420;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=945;
          this.totalPremium=5420;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=945;
          this.totalPremium=5420;
        }
      }else{
        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=560;
          this.pavalue=108;
          this.totalPremium=1003;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=1120;
          this.pavalue=216;
          this.totalPremium=2006;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=1680;
          this.pavalue=324;
          this.totalPremium=3009;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=2240;
          this.pavalue=432;
          this.totalPremium=4012;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=540;
          this.totalPremium=5015;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=540;
          this.totalPremium=5015;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=2800;
          this.pavalue=540;
          this.totalPremium=5015;
        }

      }
    }

    if(this.formcal.value.plan==50000){
      if(this.formcal.value.type==1){

        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=800;
          this.pavalue=189;
          this.totalPremium=1324;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=1600;
          this.pavalue=378;
          this.totalPremium=2648;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=2400;
          this.pavalue=567;
          this.totalPremium=3972;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=3200;
          this.pavalue=756;
          this.totalPremium=5296;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=40000;
          this.pavalue=945;
          this.totalPremium=6620;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=40000;
          this.pavalue=945;
          this.totalPremium=6620;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=40000;
          this.pavalue=945;
          this.totalPremium=6620;
        }
      }else{
        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=800;
          this.pavalue=108;
          this.totalPremium=1243;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=1600;
          this.pavalue=216;
          this.totalPremium=2486;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=2400;
          this.pavalue=324;
          this.totalPremium=3729;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=3200;
          this.pavalue=432;
          this.totalPremium=4972;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=4000;
          this.pavalue=540;
          this.totalPremium=6215;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=4000;
          this.pavalue=540;
          this.totalPremium=6215;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=4000;
          this.pavalue=540;
          this.totalPremium=6215;
        }

      }
    }

    if(this.formcal.value.plan==75000){
      if(this.formcal.value.type==1){

        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=1200;
          this.pavalue=189;
          this.totalPremium=1724;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=2400;
          this.pavalue=378;
          this.totalPremium=3448;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=3600;
          this.pavalue=567;
          this.totalPremium=5172;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=4800;
          this.pavalue=756;
          this.totalPremium=6896;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=945;
          this.totalPremium=8620;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=945;
          this.totalPremium=8620;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=945;
          this.totalPremium=8620;
        }
      }else{
        if(this.formcal.value.tenure==1){
          this.hcvalue=335;
          this.emivalue=1200;
          this.pavalue=108;
          this.totalPremium=1643;
        }
        if(this.formcal.value.tenure==2){
          this.hcvalue=670;
          this.emivalue=2400;
          this.pavalue=216;
          this.totalPremium=3286;
        }
        if(this.formcal.value.tenure==3){
          this.hcvalue=1005;
          this.emivalue=3600;
          this.pavalue=324;
          this.totalPremium=4929;
        }
        if(this.formcal.value.tenure==4){
          this.hcvalue=1340;
          this.emivalue=4800;
          this.pavalue=432;
          this.totalPremium=6572;
        }
        if(this.formcal.value.tenure==5){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=540;
          this.totalPremium=8215;
        }
        if(this.formcal.value.tenure==6){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=540;
          this.totalPremium=8215;
        }
        if(this.formcal.value.tenure==7){
          this.hcvalue=1675;
          this.emivalue=6000;
          this.pavalue=540;
          this.totalPremium=8215;
        }

      }
    }


    this.setquote()
  }

setpdfquote(){
  if (localStorage.getItem('quoteid') == 'Empty') {
    this.quote = this.quoteService.quoteObject;
  
  }
  else {
    
     // when redirected from dashboard

    let id = localStorage.getItem('quoteid');

    let arr = JSON.parse(this.localService.decrypt(localStorage.getItem('quotearray')));
    

    if (arr !== null) {
      this.quote = arr.filter((x: any) => {
        return x.id == id;
      })
    }

    this.quote = this.quote[0];
    
  }
}

  setquote(){
    this.quoteobject = this.quoteservice.quoteObject;
    this.quoteobject.agentname=this.state.agentname;
    this.quoteobject.agentid=this.state.agentid;
    this.quoteobject.name = this.state.customer.firstname + ' ' + this.state.customer.lastname;
    this.quoteobject.mobile = this.state.customer.mobile;
    this.quoteobject.email = this.state.customer.email;
    this.quoteobject.date = localStorage.getItem('date');
    this.quoteobject.id = localStorage.getItem('quoteid');
    this.quoteobject.pincode=localStorage.getItem('pincode');
    this.quoteobject.tenure=this.formcal.value.tenure+' year';

    this.quoteobject.plan = 'Axis';
    this.quoteobject.ghivalue = this.ghivalue;
    this.quoteobject.emivalue = this.emivalue;
    this.quoteobject.pavalue = this.pavalue;
    this.quoteobject.hcvalue = this.hcvalue;
    this.quoteobject.sum=this.formcal.value.loanAmount;

    this.quoteobject.premium=0;
    this.quoteobject.gst=0;
    this.quoteobject.finalpremium=this.totalPremium;


    
    this.quote=this.quoteobject;

  }

  next() {

  this.isloading=true;

setTimeout(()=>{
  this.canvas2(); 
},1000)

setTimeout(()=>{
this.isloading=false;
},2000)
  

    let p: any = '';
    let array: any = localStorage.getItem('quotearray');
    if (array !== 'null' && array !== null) {
      p = array;
      p = JSON.parse(this.localService.decrypt(p));
    }

    let length: any = null;
    if (p !== null && p !== '') {
      this.quotearray = p;
      length = this.quotearray.length;
    }

    let l: any = 0;
    if (length !== null) {
      l = length;
      
    }

    if (this.quotearray !== null && this.quotearray.length !== 0) {
      this.quotearray[l] = this.quoteobject;

    } else {
      this.quotearray[0] = this.quoteobject;
    }

    this.quoteservice.quoteArray = this.quotearray;
    localStorage.setItem('quotearray', this.localService.encrypt(this.quotearray));
    localStorage.setItem('quoteid', 'Empty');

  }

  async canvas2() {

    // this.loading=true;

    const captureElement = document.getElementById("PrintInvoice");
    html2canvas(captureElement, {
      scale: 1,
      useCORS: false,
      imageTimeout: 20000
    }).then(async (canvas: any) => {

      const imageData = canvas.toDataURL("application/pdf");
      this.imagefile = imageData;
      
     
    }
    );
    setTimeout(() => {
      this.isloading = false;
    }, 3000)
  }

  share() {
  
    if (!this.isloading) {
      SocialSharing.share(this.quote.plan + ' Invoice', '', this.imagefile, '').then(() => {
        this.loading = false;
      }).catch((error: any) => {
        console.log(error)

      });

    }

  }


  home(){
    this.componentService.isquoteschanged.next(true);

    this.router.navigateByUrl('tabs/tab1/quotes');
    this.componentService.quotecreated.next(true)
  }

}

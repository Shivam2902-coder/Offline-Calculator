import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { QuoteService } from '../services/activehealth/quote.service';
import { ComponentService } from '../services/component.service';
import { StateService } from '../services/state.service';
import { LocalService } from '../services/local.service';
const html2canvas = require('html2canvas');
import { SocialSharing } from '@ionic-native/social-sharing';
const pdfMake = require('pdfmake/build/pdfmake.js');
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'app-hfl',
  templateUrl: 'hfl.page.html',
  styleUrls: ['hfl.page.scss']
})
export class HflComponent  {

loading:boolean=false;
formcal: any;

premium1:any=0;   //aplicant
premium2:any=0;   // co-aplicant

premium:any='0.00';
gst:any='0.00';
totalPremium:any='0.00';
coshow:boolean=false;


showci:boolean=false;
showcovers: boolean = false;
pdf: boolean = false;



ghivalue: any;
emivalue: any;
pavalue: any;
civalue: any;
ahvalue: any;

gpavalue:any;
ghcvalue:any;
protectvalue:any;
waivervalue:any;

gpavalueco:any;
ghcvalueco:any;
protectvalueco:any;
waivervalueco:any;

pdfpremium:any;
pdfgst:any;
pdftotalpremium:any;


quote: any;
quotearray: any[]=[];

quoteobject: any;

isloading:boolean=false;
imagefile:any;

showsw:boolean=true;
showswco:boolean=true;

ageGroupSpan:any;
ageGroupSpanCo:any;

ageGroupError:boolean=false;
ageGroupCoError:boolean=false;

swError:boolean=false;
swcoError:boolean=false;


// 
  constructor(private formBuilder: FormBuilder,private quoteService:QuoteService, private componentService:ComponentService, private state: StateService, private router: Router, private localService: LocalService, private quoteservice: QuoteService) {

    this.formcal = this.formBuilder.group({

      age:new FormControl(""),
      ageGroup:  new FormControl([""]),
      loanAmount: new FormControl(''),
      tenure:  new FormControl(['',]),

      pASI:  new FormControl(""),

      gHC:new FormControl(false),
      gHCSI:new FormControl([""]),

      protectBenifit:  new FormControl(false),
      pBSI:new FormControl(""),
      pBTenure:new FormControl(" "),

      survivalWaiver:new FormControl(false),
      sWType:new FormControl(""),
      sWSI:  new FormControl(""),

      ageGroupCo:  new FormControl([""]),
      loanAmountCo: new FormControl(''),
      tenureCo:  new FormControl(['',]),

      ageCo:new FormControl(""),
      pASICo:  new FormControl(""),
      gPATenureCo:new FormControl(""),

      gHCCo:new FormControl(false),
      gHCSICo:new FormControl([""]),

      protectBenifitCo:  new FormControl(false),
      pBSICo:new FormControl(""),
      pBTenureCo:new FormControl(" "),

      survivalWaiverCo:new FormControl(false),
      sWTypeCo:new FormControl(""),
      sWSICo:  new FormControl(""),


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

  getFormControl(controlName: string): FormControl {
    return <FormControl>this.formcal.get(controlName);
  }

checkGHC(){
  if(this.formcal.value.gHC){
    this.formcal.get('gHC').setValue(false);
  }else{
    this.formcal.get('gHC').setValue(true);
  }
  this.getPremium();
}
  
back(){
  this.router.navigateByUrl('tabs/tab1/products')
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
  
if(age<=60 && age>55) { this.ageGroupSpan='56-60'; this.formcal.get('ageGroup').setValue(8) }
if(age<=55 && age>50) { this.ageGroupSpan='51-55'; this.formcal.get('ageGroup').setValue(7)   }
if(age<=50 && age>45) { this.ageGroupSpan='46-50';this.formcal.get('ageGroup').setValue(6)  }
if(age<=45 && age>40) { this.ageGroupSpan='41-45';this.formcal.get('ageGroup').setValue(5)  }
if(age<=40 && age>35) { this.ageGroupSpan='36-40';this.formcal.get('ageGroup').setValue(4)  }
if(age<=35 && age>30){ this.ageGroupSpan='31-35'; this.formcal.get('ageGroup').setValue(3)  }
if(age<=30 && age>25){ this.ageGroupSpan='26-30'; this.formcal.get('ageGroup').setValue(2)  }
if(age<=25 && age>17) { this.ageGroupSpan='18-25'; this.formcal.get('ageGroup').setValue(1) }
if(age<=18 ) { 
  this.ageGroupSpan=''; this.formcal.get('ageGroup').setValue(0); 
this.ageGroupError=true;
setTimeout(()=>{
this.ageGroupError=false;
},5000)
}
if(age>60 ) { 
  
  this.ageGroupSpan=''; this.formcal.get('ageGroup').setValue(0)
  this.ageGroupError=true;
  setTimeout(()=>{
  this.ageGroupError=false;
  },5000)
  
}

}

setAgeCo(){
  var dob = this.formcal.value.ageCo;
  var year = Number(dob.substr(0, 4));
  var month = Number(dob.substr(4, 2)) - 1;
  var day = Number(dob.substr(6, 2));
  var today = new Date();
  var age = today.getFullYear() - year;
  if (today.getMonth() < month || (today.getMonth() == month && today.getDate() < day)) {
    age--;
  }
  
if(age<=60 && age>55) { this.ageGroupSpanCo='56-60'; this.formcal.get('ageGroupCo').setValue(8) }
if(age<=55 && age>50) { this.ageGroupSpanCo='51-55'; this.formcal.get('ageGroupCo').setValue(7)   }
if(age<=50 && age>45) { this.ageGroupSpanCo='46-50';this.formcal.get('ageGroupCo').setValue(6)  }
if(age<=45 && age>40) { this.ageGroupSpanCo='41-45';this.formcal.get('ageGroupCo').setValue(5)  }
if(age<=40 && age>35) { this.ageGroupSpanCo='36-40';this.formcal.get('ageGroupCo').setValue(4)  }
if(age<=35 && age>30){ this.ageGroupSpanCo='31-35'; this.formcal.get('ageGroupCo').setValue(3)  }
if(age<=30 && age>25){ this.ageGroupSpanCo='26-30'; this.formcal.get('ageGroupCo').setValue(2)  }
if(age<=25 && age>17) { this.ageGroupSpanCo='18-25'; this.formcal.get('ageGroupCo').setValue(1) }
if(age<=18 ) {
   this.ageGroupSpanCo=''; this.formcal.get('ageGroupCo').setValue(0);
   this.ageGroupCoError=true;
   setTimeout(()=>{
   this.ageGroupCoError=false;
   },5000)
   
  }
if(age>65 ) { 
  this.ageGroupSpanCo=''; this.formcal.get('ageGroupCo').setValue(0);
  this.ageGroupCoError=true;
  setTimeout(()=>{
  this.ageGroupCoError=false;
  },5000)
  

}

}



parseInt(num){
  return parseInt(num);
}
checkPB(){

  if(this.formcal.value.protectBenifit){
    this.formcal.get('protectBenifit').setValue(false);
  }else{
    this.formcal.get('protectBenifit').setValue(true);
  }
  this.getPremium();
}

checkGHCCo(){
  if(this.formcal.value.gHCCo){
    this.formcal.get('gHCCo').setValue(false);
  }else{
    this.formcal.get('gHCCo').setValue(true);
  }
  this.getPremium();
}
checkPBCo(){
  if(this.formcal.value.protectBenifitCo){
    this.formcal.get('protectBenifitCo').setValue(false);
  }else{
    this.formcal.get('protectBenifitCo').setValue(true);
  }
  this.getPremium();

}

  getPremium(){

    if(this.formcal.value.ageGroup==8){ this.showsw=false}
    else{ this.showsw=true}

    if(this.formcal.value.ageGroupCo==8){ this.showswco=false}
    else{ this.showswco=true}

    this.formcal.get('pASI').setValue(this.formcal.value.loanAmount);
    this.formcal.get('pASICo').setValue(this.formcal.value.loanAmountCo);

    if(this.formcal.value.sWSI<=(0.65*this.formcal.value.loanAmount)) 
    {
       this.formcal.get('sWSI').setValue(0.65*this.formcal.value.loanAmount);
      this.swError=true;
      setTimeout(()=>{
        this.swError=false;
      },5000)
      }
    if(this.formcal.value.sWSI>=(this.formcal.value.loanAmount))
     {
       this.formcal.get('sWSI').setValue(this.formcal.value.loanAmount);
       this.swError=true;
       setTimeout(()=>{
         this.swError=false;
       },5000)
 
      }

    if(this.formcal.value.sWSICo<=(0.65*this.formcal.value.loanAmountCo))
     {
       this.formcal.get('sWSICo').setValue(0.65*this.formcal.value.loanAmountCo)
       this.swcoError=true;
       setTimeout(()=>{
         this.swcoError=false;
       },5000)
 
      }
    if(this.formcal.value.sWSICo>=(this.formcal.value.loanAmountCo)) {
      this.formcal.get('sWSICo').setValue(this.formcal.value.loanAmountCo);
      this.swcoError=true;
      setTimeout(()=>{
        this.swcoError=false;
      },5000)

    }


this.premium=0;
this.gst=0;
this.totalPremium=0;
this.premium1=0;
this.premium2=0;
  
let value1=0;
let value2=0;
let pAFactor=0;
let pAFactorCo=0;
let si=this.formcal.value.loanAmount;
let age=this.formcal.value.ageGroup;



    pAFactor=0.00299;
    value1= value1*1+this.formcal.value.pASI*pAFactor*1;

    this.gpavalue=this.formcal.value.pASI*pAFactor*1

    // code for GHC

    let  ghcvalue=0;

if(age==1 || age==2 || age==3){
  if(this.formcal.value.gHCSI==3000) ghcvalue=1920;
  if(this.formcal.value.gHCSI==5000) ghcvalue=3200;
  if(this.formcal.value.gHCSI==7000) ghcvalue=4480;
  if(this.formcal.value.gHCSI==10000) ghcvalue=6400;
}
if(age==4 || age==5  ){
  if(this.formcal.value.gHCSI==3000) ghcvalue=2400;
  if(this.formcal.value.gHCSI==5000) ghcvalue=4000;
  if(this.formcal.value.gHCSI==7000) ghcvalue=5600;
  if(this.formcal.value.gHCSI==10000) ghcvalue=8000;
}
if(age==6 || age==7  ){
  if(this.formcal.value.gHCSI==3000) ghcvalue=2880;
  if(this.formcal.value.gHCSI==5000) ghcvalue=4800;
  if(this.formcal.value.gHCSI==7000) ghcvalue=6720;
  if(this.formcal.value.gHCSI==10000) ghcvalue=9600;
}
if(age==8 ){
  if(this.formcal.value.gHCSI==3000) ghcvalue=3120;
  if(this.formcal.value.gHCSI==5000) ghcvalue=5200;
  if(this.formcal.value.gHCSI==7000) ghcvalue=7280;
  if(this.formcal.value.gHCSI==10000) ghcvalue=10400;
}

// console.log('ghc1 '+ ghcvalue)
if(this.formcal.value.gHC){
  value1=value1*1 + ghcvalue*1;

}

this.ghcvalue=ghcvalue*1

    // pb

let pBValue=0;

    if(this.formcal.value.pBTenure==3){
       pBValue=287.288136;

    }else{
       pBValue=469.491526;
    }
if(this.formcal.value.protectBenifit){

value1=value1*1 + pBValue*this.formcal.value.pBSI*0.001;
}

this.protectvalue= pBValue*this.formcal.value.pBSI*0.001;

// SW

let sWValue=0;

if(this.formcal.value.sWType==1){
  if(this.formcal.value.ageGroup==1) sWValue=8.9;
  if(this.formcal.value.ageGroup==2) sWValue=11.5;
  if(this.formcal.value.ageGroup==3) sWValue=15.86;
  if(this.formcal.value.ageGroup==4) sWValue=22.8;
  if(this.formcal.value.ageGroup==5) sWValue=50.2;
  if(this.formcal.value.ageGroup==6) sWValue=85.1;
  if(this.formcal.value.ageGroup==7) sWValue=123.9;
  if(this.formcal.value.ageGroup==8) sWValue=214.1;
}
if(this.formcal.value.sWType==2){
  if(this.formcal.value.ageGroup==1) sWValue=10.94;
  if(this.formcal.value.ageGroup==2) sWValue=14.33;
  if(this.formcal.value.ageGroup==3) sWValue=21.62;
  if(this.formcal.value.ageGroup==4) sWValue=35.16;
  if(this.formcal.value.ageGroup==5) sWValue=58.33;
  if(this.formcal.value.ageGroup==6) sWValue=97.65;
  if(this.formcal.value.ageGroup==7) sWValue=156.24;
  if(this.formcal.value.ageGroup==8) sWValue=264.83;

}
if(this.formcal.value.sWType==3){
  if(this.formcal.value.ageGroup==1) sWValue=12.48;
  if(this.formcal.value.ageGroup==2) sWValue=16.08;
  if(this.formcal.value.ageGroup==3) sWValue=24.40;
  if(this.formcal.value.ageGroup==4) sWValue=39.37;
  if(this.formcal.value.ageGroup==5) sWValue=65.70;
  if(this.formcal.value.ageGroup==6) sWValue=109.78;
  if(this.formcal.value.ageGroup==7) sWValue=176.30;
  if(this.formcal.value.ageGroup==8) sWValue=301.88;

}
if(this.formcal.value.sWType==4){
  if(this.formcal.value.ageGroup==1) sWValue=13.03;
  if(this.formcal.value.ageGroup==2) sWValue=16.08;
  if(this.formcal.value.ageGroup==3) sWValue=25.23;
  if(this.formcal.value.ageGroup==4) sWValue=40.48;
  if(this.formcal.value.ageGroup==5) sWValue=67.36;
  if(this.formcal.value.ageGroup==6) sWValue=113.38;
  if(this.formcal.value.ageGroup==7) sWValue=181.02;
  if(this.formcal.value.ageGroup==8) sWValue=312.96;

}

if(this.formcal.value.ageGroup!=8){

  value1=value1*1 +sWValue*0.001*this.formcal.value.sWSI;

  this.waivervalue=(sWValue*0.001*this.formcal.value.sWSI).toFixed(2);

  //    value1=value1*1 +sWValue*0.001*50000000;

  // this.waivervalue=(sWValue*0.001*50000000).toFixed(2);


}


    ////////////    Co-aplicant

    pAFactorCo=0.00299;
 value2=value2*1+ this.formcal.value.pASICo*pAFactorCo;

 this.gpavalueco=this.formcal.value.pASICo*pAFactorCo;

    // code for GHC

    let  ghcvalue2=0;
    let age2=this.formcal.value.ageGroupCo;

if(age2==1 || age2==2 || age2==3){
  if(this.formcal.value.gHCSICo==3000) ghcvalue2=1920;
  if(this.formcal.value.gHCSICo==5000) ghcvalue2=3200;
  if(this.formcal.value.gHCSICo==7000) ghcvalue2=4480;
  if(this.formcal.value.gHCSICo==10000) ghcvalue2=6400;
}
if(age2==4 || age2==5  ){
  if(this.formcal.value.gHCSICo==3000) ghcvalue2=2400;
  if(this.formcal.value.gHCSICo==5000) ghcvalue2=4000;
  if(this.formcal.value.gHCSICo==7000) ghcvalue2=5600;
  if(this.formcal.value.gHCSICo==10000) ghcvalue2=8000;
}
if(age2==6 || age2==7  ){
  if(this.formcal.value.gHCSICo==3000) ghcvalue2=2880;
  if(this.formcal.value.gHCSICo==5000) ghcvalue2=4800;
  if(this.formcal.value.gHCSICo==7000) ghcvalue2=6720;
  if(this.formcal.value.gHCSICo==10000) ghcvalue2=9600;
}
if(age2==8 ){
  if(this.formcal.value.gHCSICo==3000) ghcvalue2=3120;
  if(this.formcal.value.gHCSICo==5000) ghcvalue2=5200;
  if(this.formcal.value.gHCSICo==7000) ghcvalue2=7280;
  if(this.formcal.value.gHCSICo==10000) ghcvalue2=10400;
}

if(this.formcal.value.gHCCo){
  value2=value2*1 + ghcvalue2*1;

}

this.ghcvalueco=ghcvalue2*1;

// pb

let pBValueCo=0;
    if(this.formcal.value.pBTenureCo==3){
       pBValueCo=287.288136;    //287 original

    }else{
       pBValueCo=469.491526;   //469 original
    }
if(this.formcal.value.protectBenifitCo){

value2=value2*1 + pBValueCo*this.formcal.value.pBSICo*0.001;
}

this.protectvalueco=pBValueCo*this.formcal.value.pBSICo*0.001;

// sw

let sWValueCo=0;

if(this.formcal.value.sWTypeCo==1){
  if(this.formcal.value.ageGroupCo==1) sWValueCo=8.9;
  if(this.formcal.value.ageGroupCo==2) sWValueCo=11.5;
  if(this.formcal.value.ageGroupCo==3) sWValueCo=15.86;
  if(this.formcal.value.ageGroupCo==4) sWValueCo=22.8;
  if(this.formcal.value.ageGroupCo==5) sWValueCo=50.2;
  if(this.formcal.value.ageGroupCo==6) sWValueCo=85.1;
  if(this.formcal.value.ageGroupCo==7) sWValueCo=123.9;
  if(this.formcal.value.ageGroupCo==8) sWValueCo=214.1;
}
if(this.formcal.value.sWTypeCo==2){
  if(this.formcal.value.ageGroupCo==1) sWValueCo=10.94;
  if(this.formcal.value.ageGroupCo==2) sWValueCo=14.33;
  if(this.formcal.value.ageGroupCo==3) sWValueCo=21.62;
  if(this.formcal.value.ageGroupCo==4) sWValueCo=35.16;
  if(this.formcal.value.ageGroupCo==5) sWValueCo=58.33;
  if(this.formcal.value.ageGroupCo==6) sWValueCo=97.65;
  if(this.formcal.value.ageGroupCo==7) sWValueCo=156.24;
  if(this.formcal.value.ageGroupCo==8) sWValueCo=264.83;

}
if(this.formcal.value.sWTypeCo==3){
  if(this.formcal.value.ageGroupCo==1) sWValueCo=12.48;
  if(this.formcal.value.ageGroupCo==2) sWValueCo=16.08;
  if(this.formcal.value.ageGroupCo==3) sWValueCo=24.40;
  if(this.formcal.value.ageGroupCo==4) sWValueCo=39.37;
  if(this.formcal.value.ageGroupCo==5) sWValueCo=65.70;
  if(this.formcal.value.ageGroupCo==6) sWValueCo=109.78;
  if(this.formcal.value.ageGroupCo==7) sWValueCo=176.30;
  if(this.formcal.value.ageGroupCo==8) sWValueCo=301.88;

}
if(this.formcal.value.sWTypeCo==4){
  if(this.formcal.value.ageGroupCo==1) sWValueCo=13.03;
  if(this.formcal.value.ageGroupCo==2) sWValueCo=16.08;
  if(this.formcal.value.ageGroupCo==3) sWValueCo=25.23;
  if(this.formcal.value.ageGroupCo==4) sWValueCo=40.48;
  if(this.formcal.value.ageGroupCo==5) sWValueCo=67.36;
  if(this.formcal.value.ageGroupCo==6) sWValueCo=113.38;
  if(this.formcal.value.ageGroupCo==7) sWValueCo=181.02;
  if(this.formcal.value.ageGroupCo==8) sWValueCo=312.96;

}

//  value2=value2*1 +sWValueCo*0.001*this.formcal.value.sWSICo;

if(this.formcal.value.ageGroupCo!=8){
  value2=value2*1 +sWValueCo*0.001*this.formcal.value.sWSICo;

  this.waivervalueco = (sWValueCo*0.001*this.formcal.value.sWSICo).toFixed(2)
}



 

this.premium=value1*1 + value2*1;
this.gst=0.18*this.premium;
this.totalPremium=this.premium*1.18;

this.pdfpremium=this.premium.toFixed(0);  //

this.premium=this.premium.toFixed(2)

this.pdfgst=this.gst.toFixed(0);  //
this.pdftotalpremium=this.totalPremium.toFixed(0); //

this.gst=this.gst.toFixed(2);
this.totalPremium=this.totalPremium.toFixed(2);

if(this.formcal.value.ageGroup==0){
  this.premium=0;
  this.gst=0;
this.totalPremium=0;

  return;
}


this.setquote();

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
  
      this.quoteobject.plan = 'HFL';

      this.quoteobject.gpavalue = this.gpavalue;
      this.quoteobject.ghcvalue = this.ghcvalue;
      this.quoteobject.protectvalue = this.protectvalue;
      this.quoteobject.waivervalue = this.waivervalue;

      this.quoteobject.gpavalueco = this.gpavalueco;
      this.quoteobject.ghcvalueco = this.ghcvalueco;
      this.quoteobject.protectvalueco = this.protectvalueco;
      this.quoteobject.waivervalueco = this.waivervalueco;
      this.quoteobject.sum=this.formcal.value.loanAmount;
  
      this.quoteobject.premium=this.pdfpremium;
      this.quoteobject.gst=this.pdfgst;
      this.quoteobject.finalpremium=this.pdftotalpremium;
    
  
      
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

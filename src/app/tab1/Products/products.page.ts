import { Component, Input, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { InfoService } from 'src/app/services/activehealth/info.service';
import { ActiveoneService } from 'src/app/services/Active_One/activeone.service';
import { ComponentService } from 'src/app/services/component.service';
import { NgxLoadingModule } from "ngx-loading";
import { Platform } from '@ionic/angular';
@Component({
  selector: 'app-products',
  templateUrl: 'products.page.html',
  styleUrls: ['products.page.scss']
})


export class ProductsComponent {

  static subPlan: any;
  subPlan: any;
  Detail: boolean = false;

  sum: number = 100000;
  tenure: any = '1year';
  premium: number = 0;
  adults: number = 0;
  childs: number = 0;
  zone: any = 'zone1';
  members: any = 'individual';

  personalAccident: boolean = false;
  internationalCoverage: boolean = false;
  OPD: boolean = false;


  path: any;
  activehealth: boolean = false;
  ProductsData = [{ 'name': 'Activ Health' }, { 'name': 'Activ Top' }, { 'name': 'Personal Accident' }]

  category:boolean=true;
  freshport:boolean=false;
  planseleced:boolean=false;
  plus:boolean=false;

  activhealth2:boolean=false;
  activone:boolean=false;
  activhealthfresh:boolean=false;
  activhealthport:boolean=false;
  activonefresh:boolean=false;
  activoneport:boolean=false;

  groups:boolean=false;

  platformarray=[];
  platformtype='';
  loading: boolean;


  constructor(private router: Router,private platform:Platform, private componenService:ComponentService , public form: FormBuilder, private infoService: InfoService, private activeoneService: ActiveoneService) {
    localStorage.setItem('isport','false');

    this.platformarray=this.platform.platforms();
    this.platformtype=this.platformarray[0];
    this.platform.backButton.subscribeWithPriority(9999,()=>{
      this.router.navigateByUrl('tabs/tab1/members');

    })

  }

  ngOnInIt() {
  }

  selectUCO(){
    this.router.navigateByUrl('uco');

  }

  selectPFB(){
    this.router.navigateByUrl('psb');

  }

  selectHFL(){
    this.router.navigateByUrl('hfl');

  }

  selectAxis(){
    this.router.navigateByUrl('axis');

  }



  prev() {
    this.activehealth = !this.activehealth;
    this.router.navigateByUrl('tabs/tab1/members')
  }
  prev2(){

  }

  next() {
    // this.componenService.loadingbs.next(true);
    // setTimeout(()=>{
    //   this.componenService.loadingbs.next(false);
    // },1500)
    this.router.navigateByUrl('coverages')
  }
  selectPlus(){
    localStorage.setItem('plus','true');
  }
  removePlus(){
  localStorage.setItem('plus','false');
}
selectPort(){
 localStorage.setItem('isport','true');
 
}

removePort(){
   localStorage.setItem('isport','false')
}

  selectPlatinumEnhanced() {
    this.infoService.platinumPlan = 'platinumEnhanced';
    localStorage.setItem('planname', this.infoService.platinumPlan);
     this.componenService.isChanged.next(true);
  }
  selectPlatinumEssential() {
    this.infoService.platinumPlan = 'platinumEssential';
    localStorage.setItem('planname', this.infoService.platinumPlan)
    this.componenService.isChanged.next(true);

  }
  selectPlatinumPremiere() {
    this.infoService.platinumPlan = 'platinumPremiere';
    localStorage.setItem('planname', this.infoService.platinumPlan);
    this.componenService.isChanged.next(true);

  }

  selectActivOneNxt() {

    this.activeoneService.info.plan = 'NXT';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);

    this.router.navigateByUrl('activeone')
  }

  selectActivOneVytl() {
    this.activeoneService.info.plan = 'VYTL';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);

    this.router.navigateByUrl('activeone');
    this.loading=true;
    setTimeout(()=>{
this.loading=false;
    },2000)

  }

  selectActivOneMax() {
    this.activeoneService.info.plan = 'MASS';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);
    this.router.navigateByUrl('activeone');
    this.loading=true;
    setTimeout(()=>{
this.loading=false;
    },2000)

  }

  selectActivOneMaxplus() {
    this.activeoneService.info.plan = 'Maxplus';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);
    this.router.navigateByUrl('activeonevip');
    this.loading=true;
    setTimeout(()=>{
this.loading=false;
    },2000)

  }


  selectActivOneVip() {

    this.activeoneService.info.plan = 'Vip';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);
    this.router.navigateByUrl('activeonevip');
    this.loading=true;
    setTimeout(()=>{
this.loading=false;
    },2000)
  }

  selectActivOneVipPlus() {

    this.activeoneService.info.plan = 'VipPlus';
    localStorage.setItem('planname', this.activeoneService.info.plan)
    this.componenService.isChanged.next(true);

    this.router.navigateByUrl('activeonevip');
    this.loading=true;
    setTimeout(()=>{
this.loading=false;
    },2000)

  }


  select(path: any) {
    this.path = path;

  }

  selectSubPlan(plan: any) {

    ProductsComponent.subPlan = plan;
    this.activehealth = !this.activehealth;


    switch (this.path) {
      case 0:
        this.router.navigateByUrl('activehealth')
        break;

      case 1:
        this.router.navigateByUrl('activeone')
        break;

      case 2:
        this.router.navigateByUrl('tabs/tab1/personalaccident')
        break;

    }


  }


  showSubPlans() {
    this.activehealth = !this.activehealth;
  }

  setTenure(tenure: any) {

    this.tenure = tenure.detail.value;
    this.calculate()
  }

  setSI(SI: any) {

    this.sum = SI.detail.value;
    this.calculate()
  }


  calculate() {
    // this.premium = this.data[0][this.zone][this.members][this.tenure]['10-20'][this.sum]
  }

  compare() {
    this.router.navigateByUrl('tabs/tab1/compare')

  }
  details() {
    this.router.navigateByUrl('tabs/tab1/details')

  }
  coverages() {
    this.router.navigateByUrl('coverages')

  }



// 

}

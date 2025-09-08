import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ComponentService {
    public isChanged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    public isquoteschanged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    public reset: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    public quoteselectedchanged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    public loadingbs= new BehaviorSubject<boolean>(false)
    public isinfosaved= new BehaviorSubject<boolean>(false);
    public isinfosaved2= new BehaviorSubject<boolean>(false);

    public sellerinfo: BehaviorSubject<any> = new BehaviorSubject<any>('');
    public clearform = new BehaviorSubject<boolean>(false) ;
    public generatecanvas = new BehaviorSubject<boolean>(false) ;
    public quotecreated = new BehaviorSubject<boolean>(false) ;


        }

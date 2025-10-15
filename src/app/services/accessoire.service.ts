import { Injectable } from '@angular/core';
import { Accessoire } from '../model/accessoire.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};


@Injectable({
  providedIn: 'root'
})
export class AccessoireService {
  apiURL: string = 'http://localhost:8083/accessoires/api/all';


  accessoires! : Accessoire[]; //un tableau de produits
  //categories : Categorie[];
 

  constructor(private http : HttpClient) { 
    
  }

  listeAccessoire(): Observable<Accessoire[]>{
    return this.http.get<Accessoire[]>(this.apiURL);
    }

  

     
       
}
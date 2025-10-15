import { Component, OnInit } from '@angular/core';
import { Accessoire } from '../model/accessoire.model';
import { AccessoireService } from '../services/accessoire.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produits',
  imports: [CommonModule],
  templateUrl: './accessoires.component.html',
  styleUrl: './produits.component.css'
})
export class AccessoireComponent implements OnInit {

     accessoires! : Accessoire[]; //un tableau de Produit
     
     constructor(private accessoireService: AccessoireService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerAccessoires();
      }
    
      chargerAccessoires(){
        this.accessoireService.listeAccessoire().subscribe(access => {
          console.log(access);
          this.accessoires = access;
          });
      }
   

 
  

}

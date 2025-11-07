import { LightningElement,api } from 'lwc';
export default class NewAccount_Insert_LDS extends LightningElement {
    @api recordId;

    handleFuntion(event){
        console.log("Insert Account Record");

    }
}
import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import LEAVE_OBJECT from '@salesforce/schema/Leave__c';
import { createRecord } from 'lightning/uiRecordApi';

export default class EmployeeLeaveForm extends LightningElement {
    @track leaveType;
    @track startDate;
    @track endDate;
    @track reason;

    handleChange(event) {
        const field = event.target.dataset.field;
        this[field.split('__c')[0].toLowerCase()] = event.target.value;
    }

    submitLeave() {
        const fields = {};
        fields['Leave_Type__c'] = this.leaveType;
        fields['Start_Date__c'] = this.startDate;
        fields['End_Date__c'] = this.endDate;
        fields['Reason__c'] = this.reason;
        fields['Status__c'] = 'Pending';

        const recordInput = { apiName: LEAVE_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Leave Request Submitted',
                        variant: 'success',
                    }),
                );
                this.leaveType = '';
                this.startDate = '';
                this.endDate = '';
                this.reason = '';
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error creating record',
                        message: error.body.message,
                        variant: 'error',
                    }),
                );
            });
    }
}
